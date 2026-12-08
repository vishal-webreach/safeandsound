import LeadForm, { type FieldConfig } from './LeadForm';

const fields: FieldConfig[] = [
  { name: 'fullName', label: 'Full Name', required: true, autoComplete: 'name', span: 'sm:col-span-2' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'subject', label: 'Subject', span: 'sm:col-span-2' },
  { name: 'message', label: 'Message', type: 'textarea', rows: 5, required: true, span: 'sm:col-span-2' },
];

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  return <LeadForm kind="contact" fields={fields} fallbackEmail={fallbackEmail} submitLabel="Send Message" gridClass="relative grid gap-4 sm:grid-cols-2" />;
}
