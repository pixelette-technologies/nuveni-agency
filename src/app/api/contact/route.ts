import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isPlaceholderEmail, siteConfig } from "@/config/site";
import { publicNoticeVersion } from "@/data/legal";
import { validateContactPayload, type GovernedContactSubmission } from "@/lib/contactContract";
import { DurableContactDeliveryControl, sendWithBoundedRetry } from "@/lib/contactDeliveryControl";
import { emailPalette } from "@/lib/emailPalette";
import { saveContactSubmission } from "@/lib/enquiryStore";
import { getServiceSupabase } from "@/lib/supabase/server";

export const runtime = "nodejs";

const localEnquiries: GovernedContactSubmission[] = [];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function providerConfiguration() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const noticeVersion = process.env.CONTACT_PRIVACY_NOTICE_VERSION?.trim();
  const rateLimitSecret = process.env.MARKETING_CONTACT_RATE_LIMIT_SECRET?.trim();
  const consentText = process.env.NEXT_PUBLIC_CONTACT_CONSENT_TEXT?.trim();
  const allowedOrigins = (process.env.CONTACT_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const supabase = getServiceSupabase();
  const resendReady = Boolean(apiKey && !/your_resend_api_key/i.test(apiKey));
  if (
    !resendReady ||
    !to ||
    isPlaceholderEmail(to) ||
    !from ||
    isPlaceholderEmail(from) ||
    !noticeVersion ||
    !rateLimitSecret ||
    !consentText ||
    !supabase ||
    allowedOrigins.length === 0
  ) {
    return null;
  }
  return {
    apiKey,
    to,
    from,
    noticeVersion,
    rateLimitSecret,
    consentText,
    allowedOrigins,
    supabase,
  };
}

function isLocalHost(req: Request): boolean {
  const host = (req.headers.get("host") ?? "").split(":")[0]?.toLowerCase() ?? "";
  return host === "localhost" || host === "127.0.0.1";
}

function localNoticeVersion(): string {
  return publicNoticeVersion();
}

async function readJsonBody(req: Request): Promise<
  | { ok: true; body: unknown }
  | { ok: false; response: NextResponse }
> {
  const mediaType = (req.headers.get("content-type") ?? "").split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unsupported content type" }, { status: 415 })
    };
  }
  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (!Number.isFinite(contentLength) || contentLength < 0 || contentLength > 16_384) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Request too large" }, { status: 413 })
    };
  }
  try {
    const rawBody = await req.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16_384) {
      return {
        ok: false,
        response: NextResponse.json({ error: "Request too large" }, { status: 413 })
      };
    }
    return { ok: true, body: JSON.parse(rawBody) };
  } catch {
    return {
      ok: false,
      response: NextResponse.json({ error: "Invalid request body" }, { status: 400 })
    };
  }
}

async function handleLocalEnquiry(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host") ?? "";
  if (origin && origin !== `http://${host}` && origin !== `https://${host}`) {
    return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  }
  const parsed = await readJsonBody(req);
  if (!parsed.ok) return parsed.response;
  const validation = validateContactPayload(parsed.body, localNoticeVersion());
  if (!validation.ok) {
    return NextResponse.json({ error: validation.code }, { status: 400 });
  }
  localEnquiries.push(validation.value);
  await saveContactSubmission(
    validation.value,
    `I agree that ${siteConfig.agencyName} may use the details above to respond to my enquiry.`
  );
  return NextResponse.json({
    ok: true,
    submissionId: validation.value.eventId,
    replayed: false,
    storedLocally: true
  });
}

function buildTextMessage(
  submission: GovernedContactSubmission,
  name: string,
  date: string,
  submissionId: string
): string {
  const campaign = submission.attribution.campaignId || submission.attribution.utmCampaign || "not supplied";
  return [
    `New Project Enquiry - submitted via ${siteConfig.agencyName} on ${date}`,
    "",
    `Submission: ${submissionId}`,
    `Name: ${name}`,
    `Email: ${submission.email}`,
    `Company: ${submission.company || "not supplied"}`,
    `Website: ${submission.companyWebsite || "not supplied"}`,
    `Trying to improve: ${submission.improve || "not stated"}`,
    `Indicative budget: ${submission.indicativeBudget || "not stated"}`,
    `Source: ${submission.sourcePage}`,
    `Campaign: ${campaign}`,
    `Privacy notice version: ${submission.noticeVersion}`,
    "",
    "Message:",
    submission.description,
    "",
    `Reply directly to ${submission.email}`
  ].join("\n");
}

function buildEmailHtml(opts: {
  name: string;
  email: string;
  company: string;
  companyWebsite: string;
  improve: string;
  indicativeBudget: string;
  message: string;
  date: string;
  submissionId: string;
  sourcePage: string;
  campaign: string;
}): string {
  const name = escapeHtml(opts.name);
  const email = escapeHtml(opts.email);
  const company = escapeHtml(opts.company || "not supplied");
  const companyWebsite = escapeHtml(opts.companyWebsite || "not supplied");
  const improve = escapeHtml(opts.improve || "not stated");
  const indicativeBudget = escapeHtml(opts.indicativeBudget || "not stated");
  const message = escapeHtml(opts.message).replace(/\n/g, "<br/>");
  const date = escapeHtml(opts.date);
  const submissionId = escapeHtml(opts.submissionId);
  const sourcePage = escapeHtml(opts.sourcePage);
  const campaign = escapeHtml(opts.campaign || "not supplied");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/></head>
<body style="margin:0; padding:0; background-color:${emailPalette.pageBg};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${emailPalette.pageBg}; padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; font-family:Helvetica,Arial,sans-serif;">
        <tr><td style="background-color:${emailPalette.headerBg}; border-radius:16px 16px 0 0; padding:34px 32px; text-align:center;">
          <p style="margin:0; color:${emailPalette.heading}; font-size:22px; letter-spacing:0.04em;">${siteConfig.agencyName}</p>
        </td></tr>
        <tr><td style="background-color:${emailPalette.cardBg}; padding:34px 32px;">
          <span style="display:inline-block; background-color:${emailPalette.pillBg}; color:${emailPalette.pillText}; font-size:11px; font-weight:700; letter-spacing:1.5px; padding:7px 14px; border-radius:999px; text-transform:uppercase;">New Enquiry</span>
          <h1 style="color:${emailPalette.heading}; font-size:26px; font-weight:700; margin:18px 0 6px;">New Project Enquiry</h1>
          <p style="color:${emailPalette.muted}; font-size:13px; margin:0 0 26px;">Submitted via the contact page &middot; ${date}</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${emailPalette.panelBg}; border:1px solid ${emailPalette.border}; border-radius:12px;">
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Name:</strong> <span style="color:${emailPalette.body};">${name}</span></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Email:</strong> <a href="mailto:${email}" style="color:${emailPalette.link};">${email}</a></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Company:</strong> <span style="color:${emailPalette.body};">${company}</span></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Website:</strong> <span style="color:${emailPalette.body};">${companyWebsite}</span></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Trying to improve:</strong> <span style="color:${emailPalette.body};">${improve}</span></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Indicative budget:</strong> <span style="color:${emailPalette.body};">${indicativeBudget}</span></td></tr>
            <tr><td style="padding:16px 18px; border-bottom:1px solid ${emailPalette.border};"><strong style="color:${emailPalette.heading};">Message:</strong><div style="color:${emailPalette.body}; margin-top:6px;">${message}</div></td></tr>
            <tr><td style="padding:16px 18px; color:${emailPalette.body}; font-size:13px;">Submission ${submissionId}<br/>Source ${sourcePage}<br/>Campaign ${campaign}</td></tr>
          </table>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function POST(req: Request) {
  const configuration = providerConfiguration();
  if (!configuration) {
    if (isLocalHost(req)) {
      return handleLocalEnquiry(req);
    }
    return NextResponse.json({ error: "Governed contact route is not configured" }, { status: 503 });
  }
  const parsed = await readJsonBody(req);
  if (!parsed.ok) return parsed.response;
  const origin = req.headers.get("origin");
  if (!origin || !configuration.allowedOrigins.includes(origin)) {
    return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
  }

  const body = parsed.body;
  const validation = validateContactPayload(body, configuration.noticeVersion);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.code }, { status: 400 });
  }

  const submission = validation.value;
  const sourceAddress = (req.headers.get("x-forwarded-for") ?? "").split(",", 1)[0].trim()
    || req.headers.get("x-real-ip")?.trim()
    || "";
  if (!sourceAddress) {
    return NextResponse.json({ error: "Request source unavailable" }, { status: 400 });
  }

  // Persist to Supabase first. A saved row is enough for the visitor to see success
  // even if Resend fails afterward.
  const stored = await saveContactSubmission(submission, configuration.consentText);

  let control: DurableContactDeliveryControl;
  let decision;
  try {
    control = new DurableContactDeliveryControl({
      entity: "MARKETING",
      supabase: configuration.supabase,
      hmacSecret: configuration.rateLimitSecret,
    });
    decision = await control.begin(submission.eventId, submission, sourceAddress);
  } catch {
    if (stored) {
      return NextResponse.json({ ok: true, submissionId: submission.eventId, replayed: false });
    }
    return NextResponse.json({ error: "Durable submission control unavailable" }, { status: 503 });
  }
  if (decision.action === "RATE_LIMITED") {
    return NextResponse.json(
      { error: "Submission rate limit reached" },
      { status: 429, headers: { "Retry-After": String(decision.retryAfterSeconds) } },
    );
  }
  if (decision.action === "IN_PROGRESS") {
    return NextResponse.json({ error: "Submission already in progress" }, { status: 409 });
  }
  if (decision.action === "CONFLICT") {
    return NextResponse.json({ error: "Submission identity conflict" }, { status: 409 });
  }
  if (decision.action === "EXHAUSTED") {
    if (stored) {
      return NextResponse.json({ ok: true, submissionId: submission.eventId, replayed: false });
    }
    return NextResponse.json({ error: "Submission retry limit exhausted" }, { status: 503 });
  }
  if (decision.action === "REPLAY") {
    return NextResponse.json({ ok: true, submissionId: decision.submissionId, replayed: true });
  }

  const resend = new Resend(configuration.apiKey);
  const name = `${submission.firstName} ${submission.lastName}`.trim();
  const submissionId = submission.eventId;
  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  const campaign = submission.attribution.campaignId || submission.attribution.utmCampaign || "";
  const delivery = await sendWithBoundedRetry(
    () => resend.emails.send({
      from: configuration.from,
      to: configuration.to,
      replyTo: submission.email,
      subject: `New Project Enquiry from ${name} - ${siteConfig.agencyName}`,
      text: buildTextMessage(submission, name, date, submissionId),
      html: buildEmailHtml({
        name,
        email: submission.email,
        company: submission.company ?? "",
        companyWebsite: submission.companyWebsite ?? "",
        improve: submission.improve ?? "",
        indicativeBudget: submission.indicativeBudget ?? "not stated",
        message: submission.description,
        date,
        submissionId,
        sourcePage: submission.sourcePage,
        campaign
      })
    }, { idempotencyKey: decision.idempotencyKey }),
    (result) => !result.error && Boolean(result.data?.id),
  );

  if (!delivery.ok) {
    await control.fail(decision.lease).catch(() => undefined);
    // Email failed, but the enquiry is already in Supabase — treat as received.
    if (stored) {
      return NextResponse.json({ ok: true, submissionId, replayed: false, emailDelivered: false });
    }
    return NextResponse.json({ error: "Failed to send message" }, { status: 502 });
  }
  const resendId = delivery.value.data!.id;
  try {
    await control.complete(decision.lease, resendId);
  } catch {
    if (stored) {
      await saveContactSubmission(submission, configuration.consentText, resendId);
      return NextResponse.json({ ok: true, submissionId, replayed: false });
    }
    return NextResponse.json({ error: "Delivery receipt could not be committed" }, { status: 503 });
  }
  await saveContactSubmission(submission, configuration.consentText, resendId);
  return NextResponse.json({ ok: true, submissionId, replayed: false, emailDelivered: true });
}
