import LeadForm, { type FieldConfig } from './LeadForm';

const fields: FieldConfig[] = [
  { name: 'groupName', label: 'Company / Group', autoComplete: 'organization' },
  { name: 'fullName', label: 'Full Name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'passengers', label: 'Passengers', type: 'number', required: true, min: 1 },
  { name: 'pickupDateTime', label: 'Pickup Date & Time', type: 'datetime-local', required: true },
  { name: 'pickupAddress', label: 'Pickup Address', required: true, autoComplete: 'street-address' },
  { name: 'dropoffAddress', label: 'Drop-off Address', required: true },
  { name: 'details', label: 'Trip Details', type: 'textarea', rows: 2, span: 'sm:col-span-2 lg:col-span-3' },
];

export default function QuoteForm({ fallbackEmail }: { fallbackEmail: string }) {
  return (
    <LeadForm
      kind="quote"
      fields={fields}
      fallbackEmail={fallbackEmail}
      submitLabel="Get My Free Quote"
      gridClass="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      submitSpan="sm:col-span-2 lg:col-span-1"
    />
  );
}
