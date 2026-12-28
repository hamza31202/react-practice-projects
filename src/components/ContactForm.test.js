import { fireEvent, render, screen } from '@testing-library/react';
import ContactForm, { validateContactForm } from './ContactForm';

const validValues = {
  name: 'Sara Ahmed',
  email: 'sara@example.com',
  projectType: 'website',
  message: 'I need a website for my bakery with online orders.',
};

test('validateContactForm accepts a complete, valid enquiry', () => {
  expect(validateContactForm(validValues)).toEqual({});
});

test('validateContactForm reports every broken rule at once', () => {
  const errors = validateContactForm({
    name: 'S',
    email: 'not-an-email',
    projectType: '',
    message: 'Too short',
  });
  expect(Object.keys(errors).sort()).toEqual([
    'email',
    'message',
    'name',
    'projectType',
  ]);
});

test('validateContactForm rejects an over-long message', () => {
  const errors = validateContactForm({
    ...validValues,
    message: 'x'.repeat(501),
  });
  expect(errors.message).toMatch(/under 500 characters/i);
});

test('submitting an empty form shows linked errors and focuses the first field', () => {
  render(<ContactForm />);
  fireEvent.click(screen.getByRole('button', { name: /send enquiry/i }));

  const nameInput = screen.getByLabelText(/your name/i);
  expect(nameInput).toHaveAttribute('aria-invalid', 'true');
  const describedBy = nameInput.getAttribute('aria-describedby');
  expect(document.getElementById(describedBy)).toHaveTextContent(
    /please enter your name/i
  );
  expect(nameInput).toHaveFocus();

  expect(screen.getByLabelText(/email address/i)).toHaveAttribute(
    'aria-invalid',
    'true'
  );
  expect(
    screen.getByText('Please choose a project type.')
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/passed validation/i)
  ).not.toBeInTheDocument();
});

test('fixing a field clears only that field error', () => {
  render(<ContactForm />);
  fireEvent.click(screen.getByRole('button', { name: /send enquiry/i }));
  expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/your name/i), {
    target: { value: 'Sara Ahmed' },
  });

  expect(
    screen.queryByText(/please enter your name/i)
  ).not.toBeInTheDocument();
  // The other errors stay until those fields are fixed too.
  expect(
    screen.getByText(/valid email address/i)
  ).toBeInTheDocument();
});

test('a valid submission announces success and resets the form', () => {
  render(<ContactForm />);
  fireEvent.change(screen.getByLabelText(/your name/i), {
    target: { value: validValues.name },
  });
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: validValues.email },
  });
  fireEvent.change(screen.getByLabelText(/project type/i), {
    target: { value: validValues.projectType },
  });
  fireEvent.change(screen.getByLabelText(/tell me about the project/i), {
    target: { value: validValues.message },
  });

  fireEvent.click(screen.getByRole('button', { name: /send enquiry/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/passed validation/i);
  expect(screen.getByLabelText(/your name/i)).toHaveValue('');
  expect(screen.getByLabelText(/tell me about the project/i)).toHaveValue('');
});
