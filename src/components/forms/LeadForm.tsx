import { useId, useState, type SubmitEvent } from 'react';
import { emailPattern, phonePattern, submitLead, type LeadKind } from '../../lib/forms';

export interface FieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'datetime-local' | 'textarea';
  required?: boolean;
  autoComplete?: string;
  /** Tailwind col-span classes for the grid */
  span?: string;
  min?: number;
  rows?: number;
}

interface Props {
  kind: LeadKind;
  fields: FieldConfig[];
  fallbackEmail: string;
  submitLabel: string;
  /** Tailwind grid classes for the field layout */
  gridClass?: string;
  submitSpan?: string;
}

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'sent'; via: 'endpoint' | 'mailto' } | { state: 'error'; message: string };

function validate(field: FieldConfig, value: string): string | null {
  const v = value.trim();
  if (field.required && !v) return `${field.label} is required.`;
  if (!v) return null;
  if (field.type === 'email' && !emailPattern.test(v)) return 'Please enter a valid email address.';
  if (field.type === 'tel' && !phonePattern.test(v)) return 'Please enter a valid phone number.';
  if (field.type === 'number' && field.min !== undefined && Number(v) < field.min) return `Must be at least ${field.min}.`;
  return null;
}

export default function LeadForm({ kind, fields, fallbackEmail, submitLabel, gridClass = 'grid gap-4 sm:grid-cols-2', submitSpan = 'sm:col-span-2' }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v)]),
    );

    const next: Record<string, string> = {};
    for (const f of fields) {
      const err = validate(f, data[f.name] ?? '');
      if (err) next[f.name] = err;
    }
    setErrors(next);
    const firstInvalid = fields.find((f) => next[f.name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus({ state: 'sending' });
    const result = await submitLead(kind, data, fallbackEmail);
    if (result.ok) {
      setStatus({ state: 'sent', via: result.via });
      if (result.via === 'endpoint') form.reset();
    } else {
      setStatus({ state: 'error', message: result.error });
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={gridClass} aria-describedby={`${uid}-status`}>
      {/* Honeypot (hidden from humans & assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const errId = `${id}-err`;
        const invalid = Boolean(errors[f.name]);
        const common = {
          id,
          name: f.name,
          required: f.required,
          autoComplete: f.autoComplete,
          'aria-invalid': invalid,
          'aria-describedby': invalid ? errId : undefined,
          className: 'field',
          onChange: () => invalid && setErrors(({ [f.name]: _omit, ...rest }) => rest),
        };
        return (
          <div key={f.name} className={f.span ?? ''}>
            <label htmlFor={id} className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-(--s-muted)">
              {f.label}
              {f.required && <span className="text-gold-600" aria-hidden="true"> *</span>}
            </label>
            {f.type === 'textarea' ? (
              <textarea {...common} rows={f.rows ?? 3} />
            ) : (
              <input {...common} type={f.type ?? 'text'} min={f.min} inputMode={f.type === 'tel' ? 'tel' : undefined} />
            )}
            {invalid && (
              <p id={errId} className="mt-1 text-xs font-medium text-red-600">
                {errors[f.name]}
              </p>
            )}
          </div>
        );
      })}

      <div className={`${submitSpan} flex flex-col items-stretch gap-3`}>
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 btn-gold rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === 'sending' ? 'Sending…' : submitLabel}
        </button>
        <p id={`${uid}-status`} role="status" aria-live="polite" className="text-center text-sm">
          {status.state === 'sent' && status.via === 'endpoint' && (
            <span className="font-semibold text-(--s-accent)">Thank you! We'll be in touch shortly.</span>
          )}
          {status.state === 'sent' && status.via === 'mailto' && (
            <span className="font-semibold text-(--s-accent)">Your email app has opened with your details — just press send.</span>
          )}
          {status.state === 'error' && (
            <span className="font-medium text-red-600">
              Sorry, that didn't go through ({status.message}). Please call us or try again.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
