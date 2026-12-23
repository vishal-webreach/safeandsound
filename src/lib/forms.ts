/**
 * Lead submission shared by the quote & contact forms (LeadForm.astro).
 *
 * Set PUBLIC_FORM_ENDPOINT in `.env` (e.g. a Formspree / Web3Forms / Netlify / your own API URL)
 * to POST submissions as JSON. Without it, the form falls back to opening the visitor's
 * email client with the details pre-filled, so leads are never silently lost.
 */

export type LeadKind = 'quote' | 'contact';
export type LeadData = Record<string, string>;

export type SubmitResult = { ok: true; via: 'endpoint' | 'mailto' } | { ok: false; error: string };

const ENDPOINT = import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined;

export async function submitLead(kind: LeadKind, data: LeadData, fallbackEmail: string): Promise<SubmitResult> {
  // Honeypot — bots fill hidden fields, humans don't.
  if (data._gotcha) return { ok: true, via: 'endpoint' };

  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ formType: kind, ...data }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      return { ok: true, via: 'endpoint' };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Something went wrong.' };
    }
  }

  const subject = kind === 'quote' ? 'Free Quote Request' : data.subject || 'Website Enquiry';
  const body = Object.entries(data)
    .filter(([k, v]) => v && !k.startsWith('_'))
    .map(([k, v]) => `${labelize(k)}: ${v}`)
    .join('\n');
  window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { ok: true, via: 'mailto' };
}

const labelize = (key: string) =>
  key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phonePattern = /^[+()\-.\s\d]{7,20}$/;
