"use client";

import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import * as Yup from "yup";
import { DEMO_OPTIONS } from "@/lib/contactContract";
import { DEFAULT_CONSENT_TEXT, PRIVACY_HREF, SENSITIVE_DATA_WARNING, publicConsentText, publicNoticeVersion } from "@/data/legal";
import Link from "next/link";
import { Button, FormInput, FormSelect, FormTextArea, Heading } from "../feature";

interface DemoValues {
  name: string;
  email: string;
  companyWebsite: string;
  improve: string;
  description: string;
  consent: boolean;
  noticeVersion: string;
  formStartedAt: string;
  sourcePage: string;
  _website: string;
}

const schema = Yup.object({
  name: Yup.string().min(2).max(80).required("Name is required"),
  email: Yup.string().email("Invalid email address").required("Work email is required"),
  companyWebsite: Yup.string().max(200),
  improve: Yup.string().oneOf([...DEMO_OPTIONS, ""]).required("Choose a demo"),
  description: Yup.string().max(2000),
  consent: Yup.boolean().oneOf([true], "Please confirm the privacy notice before submitting")
});

export default function DemoForm() {
  const noticeVersion = publicNoticeVersion();
  const consentText = publicConsentText(DEFAULT_CONSENT_TEXT);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const initialValues: DemoValues = {
    name: "",
    email: "",
    companyWebsite: "",
    improve: "",
    description: "",
    consent: false,
    noticeVersion,
    formStartedAt: new Date().toISOString(),
    sourcePage: "/demo",
    _website: ""
  };

  const handleSubmit = async (
    values: DemoValues,
    { resetForm, setSubmitting }: FormikHelpers<DemoValues>
  ) => {
    setSubmitState("idle");
    try {
      const parts = values.name.trim().split(/\s+/);
      const firstName = parts[0] ?? values.name;
      const lastName = parts.slice(1).join(" ") || "Enquiry";
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: crypto.randomUUID(),
          firstName,
          lastName: lastName.length >= 2 ? lastName : "Enquiry",
          email: values.email,
          company: "",
          companyWebsite: values.companyWebsite,
          improve: values.improve,
          indicativeBudget: "",
          description:
            values.description.trim().length >= 10
              ? values.description
              : `Private demo request: ${values.improve}`,
          consent: values.consent,
          noticeVersion,
          formStartedAt: values.formStartedAt,
          sourcePage: "/demo",
          _website: values._website,
          attribution: {
            landingPage: "/demo",
            referrer: ""
          }
        })
      });
      if (response.ok) {
        setSubmitState("success");
        resetForm({
          values: { ...initialValues, formStartedAt: new Date().toISOString() }
        });
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitState === "success") {
    return (
      <div className='contactUsForm contactUsForm--success' role='status'>
        <Heading className='h3'>Thank you</Heading>
        <p>We have received your private demo request.</p>
      </div>
    );
  }

  return (
    <div className='contactUsForm'>
      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form noValidate>
            <div aria-hidden='true' style={{ position: "absolute", left: "-10000px" }}>
              <label htmlFor='demo-website'>Website</label>
              <Field id='demo-website' name='_website' tabIndex={-1} autoComplete='off' />
            </div>
            <FormInput label='Name' name='name' place='Enter your name' autoComplete='name' />
            <FormInput
              label='Work email'
              name='email'
              place='Enter your work email'
              type='email'
              autoComplete='email'
            />
            <FormInput
              label='Company / website URL'
              name='companyWebsite'
              place='Enter your company or website'
            />
            <FormSelect
              label='Demo selection'
              name='improve'
              place='Select a demo'
              options={DEMO_OPTIONS}
            />
            <FormTextArea
              label='What are you looking to launch or fix? (optional)'
              name='description'
              place='Share the launch, audit or commercial problem if you want to.'
            />
            <p className='small'>{SENSITIVE_DATA_WARNING}</p>
            <label className='contactUsFormConsent' htmlFor='demo-consent'>
              <Field type='checkbox' name='consent' id='demo-consent' />
              <span>
                {consentText}{" "}
                <a href={PRIVACY_HREF} target='_blank' rel='noreferrer' className='link'>
                  Read the privacy notice
                </a>
              </span>
            </label>
            <ErrorMessage name='consent'>
              {msg => (
                <div className='form-error' role='alert'>
                  {msg}
                </div>
              )}
            </ErrorMessage>
            <Button type='submit' className='primary-full btn--pill' disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Request Private Demo"}
            </Button>
            {submitState === "error" && (
              <p role='alert' style={{ marginTop: "0.625rem", color: "var(--color-danger)" }}>
                The enquiry route is unavailable. No submission has been confirmed.
              </p>
            )}
            <p className='small'>
              Prefer a project conversation?{" "}
              <Link href='/contact' className='link'>
                Discuss Your Project
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}
