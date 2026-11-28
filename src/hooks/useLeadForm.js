import { useCallback, useRef, useState } from 'react';
import { validateAll, validateField } from '../lib/validation';
import { LeadError, submitLead } from '../lib/leadApi';

const GENERIC_ERROR = 'Something went wrong while submitting your request. Please try again.';

export function useLeadForm(config, defaults = {}, onInvalid) {
  const initialRef = useRef(null);
  if (!initialRef.current) {
    initialRef.current = Object.fromEntries(config.fields.map((f) => [f.name, defaults?.[f.name] ?? '']));
  }

  const [values, setValues] = useState(initialRef.current);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const lockRef = useRef(false); // synchronous guard: blocks double-clicks / Enter-mashing
  const startedAtRef = useRef(0);
  const honeypotRef = useRef(null);

  const handleChange = useCallback(
    (name, value) => {
      if (!startedAtRef.current) startedAtRef.current = Date.now();
      setValues((prev) => ({ ...prev, [name]: value }));
      // Once a field shows an error, re-check live so it clears as soon as it is fixed.
      setErrors((prev) => {
        if (!prev[name]) return prev;
        const field = config.fields.find((f) => f.name === name);
        const message = validateField(field, value);
        const next = { ...prev };
        if (message) next[name] = message;
        else delete next[name];
        return next;
      });
      setStatus((s) => (s === 'error' ? 'idle' : s));
    },
    [config]
  );

  const handleBlur = (field) => {
    const message = validateField(field, values[field.name]);
    setErrors((prev) => {
      if ((prev[field.name] || '') === message) return prev;
      const next = { ...prev };
      if (message) next[field.name] = message;
      else delete next[field.name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (lockRef.current) return;

    const found = validateAll(config.fields, values);
    setErrors(found);
    const firstInvalid = config.fields.find((f) => found[f.name]);
    if (firstInvalid) {
      setStatus('idle');
      onInvalid?.(firstInvalid.name);
      return;
    }

    lockRef.current = true;
    setStatus('submitting');
    setErrorMessage('');
    try {
      await submitLead({
        formType: config.formType,
        values,
        startedAt: startedAtRef.current,
        honeypot: honeypotRef.current?.value,
      });
      // Reset ONLY after success; on failure the visitor keeps everything they typed.
      setValues(initialRef.current);
      setErrors({});
      startedAtRef.current = 0;
      setStatus('success');
    } catch (err) {
      if (import.meta.env.DEV) console.error('[lead form]', err);
      setErrorMessage(err instanceof LeadError && err.code === 'cooldown' ? err.message : GENERIC_ERROR);
      setStatus('error');
    } finally {
      lockRef.current = false;
    }
  };

  const reset = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return { values, errors, status, errorMessage, handleChange, handleBlur, handleSubmit, reset, honeypotRef };
}
