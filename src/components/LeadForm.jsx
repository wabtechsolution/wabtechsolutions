import { useEffect, useId, useRef } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { FORM_CONFIGS } from '../lib/formConfigs';
import { useLeadForm } from '../hooks/useLeadForm';
import { whatsappLink } from '../lib/siteConfig';
import '../styles/LeadForm.css';

function Field({ field, id, value, error, onChange, onBlur }) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    value,
    onChange: (e) => onChange(field.name, e.target.value),
    onBlur: () => onBlur(field),
    autoComplete: field.autoComplete,
    'aria-required': field.required ? true : undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  let control;
  if (field.type === 'select') {
    control = (
      <select {...shared}>
        <option value="">{field.placeholder || 'Select an option'}</option>
        {field.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else if (field.type === 'textarea') {
    control = <textarea {...shared} rows={field.rows || 5} maxLength={field.maxLength} placeholder={field.placeholder} />;
  } else {
    control = (
      <input
        {...shared}
        type={field.type}
        inputMode={field.inputMode}
        maxLength={field.maxLength}
        placeholder={field.placeholder}
      />
    );
  }

  const classes = ['lf-field', field.half ? 'lf-field--half' : '', error ? 'is-invalid' : ''].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <label htmlFor={id}>
        {field.label}
        {field.required && (
          <span className="lf-req" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {control}
      {error && (
        <p id={errorId} className="lf-error">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

/**
 * One accessible, responsive lead form used by Contact, Quotes and every service page.
 * variant: 'contact' | 'quote' | 'consultation'
 */
export default function LeadForm({ variant = 'contact', defaultValues, className = '' }) {
  const config = FORM_CONFIGS[variant];
  const baseId = useId();
  const formRef = useRef(null);
  const successRef = useRef(null);

  const { values, errors, status, errorMessage, handleChange, handleBlur, handleSubmit, reset, honeypotRef } = useLeadForm(
    config,
    defaultValues,
    (name) => formRef.current?.elements.namedItem(name)?.focus()
  );

  const submitting = status === 'submitting';
  const errorCount = Object.keys(errors).length;

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  if (status === 'success') {
    return (
      <div className={`lf-success ${className}`} ref={successRef} tabIndex={-1} role="status">
        <CheckCircle2 size={44} aria-hidden="true" />
        <h3>Thank you!</h3>
        <p>Your request has been received. Our team will contact you shortly.</p>
        <div className="lf-success-actions">
          <a
            className="lf-btn-secondary"
            href={whatsappLink(`Hi WebTechSolution! I just sent a ${config.formType.toLowerCase()} from your website.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
          <button type="button" className="lf-btn-secondary" onClick={reset}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className={`lf-form ${className}`} onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <p className="lf-note">
        Fields marked <span aria-hidden="true">*</span>
        <span className="visually-hidden">with an asterisk</span> are required.
      </p>

      <div className="lf-grid">
        {config.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            id={`${baseId}-${field.name}`}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ))}
      </div>

      {/* Honeypot: invisible to people, irresistible to form-filling bots */}
      <div className="lf-hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <button type="submit" className="lf-submit" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 size={18} className="lf-spin" aria-hidden="true" /> {config.submittingLabel}
          </>
        ) : (
          <>
            <Send size={18} aria-hidden="true" /> {config.submitLabel}
          </>
        )}
      </button>

      <div className="lf-live" role="status" aria-live="polite">
        {submitting && 'Submitting...'}
      </div>
      <div role="alert">
        {errorCount > 0 && status !== 'error' && (
          <p className="lf-alert lf-alert--error">
            <AlertCircle size={18} aria-hidden="true" /> Please fix the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`} and try again.
          </p>
        )}
        {status === 'error' && (
          <p className="lf-alert lf-alert--error">
            <AlertCircle size={18} aria-hidden="true" /> {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
