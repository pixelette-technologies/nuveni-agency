import type { ThemeOptions } from '@/components/pix/theme';
import type { AgentConfig } from '@/lib/pix';
import { publicConsentText, publicNoticeVersion } from '@/data/legal';

/**
 * Visitor-facing agent config for Nuveni Agency.
 *
 * Colours, fonts and layout come from this file (site tokens in
 * `src/scss/globels/_tokens.scss`), not from the package's Technologies
 * purple defaults. Name "Pix M" is a placeholder until the company chooses.
 */
export const marketingAgentConfig: AgentConfig = {
  id: 'marketing',
  name: 'Pix M',
  descriptor: 'AI Assistant',
  contactPath: '/contact',
  colors: {
    // Brand layer from _tokens.scss
    accent: 'var(--color-brand)',
    hover: 'var(--color-brand-hover)',
    tint: 'var(--color-brand-tint)',
    dark: 'var(--color-footer-bg)',
    lift: 'var(--color-brand)',
    rim: 'var(--color-brand-hover)',
    panel: 'var(--color-page)',
    text: 'var(--color-ink)',
    muted: 'var(--color-muted)',
  },
  fonts: {
    // Same roles as the Marketing site (Manrope / Outfit)
    sans: 'var(--font-body)',
    serif: 'var(--font-display)',
    mono: 'var(--font-mono)',
  },
  starters: [
    'How do you help with demand generation?',
    'What does pipeline and conversion work cover?',
    'What marketing services do you offer?',
    'How do you approach growth strategy?',
  ],
  questions: {
    objective: 'What are you trying to grow or improve?',
    existing: 'What does demand, pipeline or conversion look like today?',
    deadline: 'Is there a deadline?',
    success: 'What would a successful result look like for growth?',
  },
  companyQuestion: 'Which company are you enquiring on behalf of?',
  honeypotField: '_website',
  consent: {
    label: publicConsentText(
      'I agree that Nuveni Agency may use my name, email and enquiry details to respond to this request.'
    ),
    noticeVersion: publicNoticeVersion(),
  },
};

/**
 * Layout: 20px inset from the viewport edge. z-index sits above
 * CookieConsent (9999) so the launcher is not trapped under the banner.
 */
export const marketingThemeOptions: ThemeOptions = {
  zIndex: 10000,
  bottom: '20px',
  right: '20px',
};

export default marketingAgentConfig;
