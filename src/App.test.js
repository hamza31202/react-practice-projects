import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the FineWebs navbar and the task tracker', () => {
  render(<App />);
  expect(screen.getByText('FineWebs')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /task tracker/i })
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/new task/i)).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /searchable project table/i })
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/search projects/i)).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /accessible faq accordion/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /accessible contact form/i })
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
});
