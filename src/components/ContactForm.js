import { useRef, useState } from 'react';

export const MESSAGE_MIN_LENGTH = 20;
export const MESSAGE_MAX_LENGTH = 500;

const INITIAL_VALUES = { name: '', email: '', projectType: '', message: '' };

const FIELD_ORDER = ['name', 'email', 'projectType', 'message'];

/**
 * Pure validation helper for the contact form.
 * Takes the raw field values and returns an object of error messages
 * keyed by field name — an empty object means the form is valid.
 * Keeping this separate from the component makes every rule unit-testable.
 */
export function validateContactForm(values) {
  const errors = {};
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const message = (values.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address, e.g. name@example.com.';
  }
  if (!values.projectType) {
    errors.projectType = 'Please choose a project type.';
  }
  if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Please add a few more details (at least ${MESSAGE_MIN_LENGTH} characters).`;
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
  }
  return errors;
}

function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fieldRefs = useRef({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    // Clear a field's error as soon as the user starts fixing it,
    // instead of leaving a stale message under corrected input.
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setSubmitted(false);
      // Move focus to the first problem so keyboard and screen-reader
      // users land exactly where the fix is needed.
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
  }

  function fieldProps(field) {
    return {
      id: `contact-${field}`,
      name: field,
      value: values[field],
      onChange: handleChange,
      ref: (element) => {
        fieldRefs.current[field] = element;
      },
      'aria-invalid': errors[field] ? 'true' : undefined,
      'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    };
  }

  function renderError(field) {
    if (!errors[field]) return null;
    return (
      <p className="contact-form__error" id={`contact-${field}-error`}>
        {errors[field]}
      </p>
    );
  }

  const messageLength = values.message.trim().length;

  return (
    <section className="contact-form" aria-labelledby="contact-form-heading">
      <p className="contact-form__eyebrow">Practice project</p>
      <h2 id="contact-form-heading">Accessible Contact Form</h2>
      <p className="contact-form__summary">
        Inline validation done accessibly: errors are linked to their fields,
        focus moves to the first problem, and success is announced. Demo only
        — nothing is sent anywhere.
      </p>

      <form noValidate onSubmit={handleSubmit}>
        <div className="contact-form__field">
          <label htmlFor="contact-name">Your name</label>
          <input
            type="text"
            autoComplete="name"
            placeholder="e.g. Sara Ahmed"
            {...fieldProps('name')}
          />
          {renderError('name')}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-email">Email address</label>
          <input
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            {...fieldProps('email')}
          />
          {renderError('email')}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-projectType">Project type</label>
          <select {...fieldProps('projectType')}>
            <option value="">Choose a project type…</option>
            <option value="website">Business website</option>
            <option value="ecommerce">E-commerce store</option>
            <option value="web-app">Web application</option>
            <option value="other">Something else</option>
          </select>
          {renderError('projectType')}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-message">Tell me about the project</label>
          <textarea
            rows="4"
            placeholder="What should the site do, and who is it for?"
            {...fieldProps('message')}
          />
          <p className="contact-form__hint" aria-hidden="true">
            {messageLength}/{MESSAGE_MAX_LENGTH} characters (minimum{' '}
            {MESSAGE_MIN_LENGTH})
          </p>
          {renderError('message')}
        </div>

        <button className="contact-form__submit" type="submit">
          Send enquiry
        </button>

        {submitted && (
          <p className="contact-form__success" role="status">
            Thanks — your enquiry passed validation and the form has been
            reset. (Demo form: no message was actually sent.)
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactForm;
