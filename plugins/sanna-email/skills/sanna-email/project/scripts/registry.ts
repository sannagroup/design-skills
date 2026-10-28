// The Resend templates this project publishes. One entry per email.
//
//   email     the component (default export of emails/<name>.tsx). It is rendered with its own PreviewProps,
//             so the {{{var}}} placeholders reach Resend. Pass `props` only to override them.
//   id        the Resend template id. Leave it out for a new email; `--create` prints one to paste here.
//   meta      what Resend stores next to the HTML: sender, subject, variables (with fallbacks).
//
// NB: never PATCH html into a template made in Resend's visual editor (TipTap) — it breaks the editor view for good.
// Create a new code template with --create instead.
import type { ComponentType } from 'react';
import HorizonBankReminder from '../emails/horizon-bank-reminder';
import OneYearAnniversary from '../emails/one-year-anniversary';
import ReelleRettighetshavere from '../emails/reelle-rettighetshavere';

export interface TemplateEntry {
  id?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  email: ComponentType<any> & { PreviewProps?: Record<string, unknown> };
  props?: Record<string, unknown>;
  meta: {
    name: string;
    alias: string;
    from: string;
    subject: string;
    replyTo: string[];
    variables: { key: string; type: 'string' | 'number'; fallbackValue?: string | number }[];
  };
}

const sender = { from: 'Hei <hei@mail.sanna.co>', replyTo: ['hei@sanna.co'] };

export const templates: Record<string, TemplateEntry> = {
  // Live code template (created via the Resend MCP on 20 Oct 2026, still a draft). Replaces the visual-editor
  // template bee47d64 «Reelle rettighetshavere (Copy)», which must not be PATCHed.
  // company_name and invoice_due_date are not used in the copy; they were kept from the original template.
  'reelle-rettighetshavere': {
    id: '080678c9-4ff8-4f2b-9908-4c85741302be',
    email: ReelleRettighetshavere,
    meta: {
      ...sender,
      name: 'Reelle rettighetshavere (Horizon)',
      alias: 'reelle-rettighetshavere-horizon',
      subject: 'Har du fått tvangsmulkt for reelle rettighetshavere?',
      variables: [
        { key: 'company_name', type: 'string', fallbackValue: 'ditt selskap' },
        { key: 'first_name', type: 'string', fallbackValue: 'hei' },
        { key: 'invoice_due_date', type: 'string' },
      ],
    },
  },
  // Draft, not in Resend yet. Subject taken from the title until one is agreed.
  'horizon-bank-reminder': {
    email: HorizonBankReminder,
    meta: {
      ...sender,
      name: 'Bank reminder (Horizon)',
      alias: 'bank-reminder-horizon',
      subject: 'Knytt banken din til Sanna',
      variables: [
        { key: 'first_name', type: 'string', fallbackValue: 'hei' },
        { key: 'company_name', type: 'string', fallbackValue: 'selskapet ditt' },
        { key: 'organization_number', type: 'string' },
      ],
    },
  },
  // Draft, not in Resend yet. Subject taken from the title until one is agreed.
  'one-year-anniversary': {
    email: OneYearAnniversary,
    meta: {
      ...sender,
      name: 'One year anniversary (Horizon)',
      alias: 'one-year-anniversary-horizon',
      subject: 'Gratulerer med ett år i Sanna',
      variables: [
        { key: 'first_name', type: 'string', fallbackValue: 'hei' },
        { key: 'company_name', type: 'string', fallbackValue: 'selskapet ditt' },
        { key: 'organization_number', type: 'string' },
      ],
    },
  },
};
