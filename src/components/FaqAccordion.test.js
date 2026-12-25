import { fireEvent, render, screen } from '@testing-library/react';
import FaqAccordion, { getNextHeaderIndex } from './FaqAccordion';

const items = [
  { id: 'one', question: 'First question?', answer: 'First answer.' },
  { id: 'two', question: 'Second question?', answer: 'Second answer.' },
  { id: 'three', question: 'Third question?', answer: 'Third answer.' },
];

test('opens the first answer by default with correct ARIA wiring', () => {
  render(<FaqAccordion items={items} />);
  const first = screen.getByRole('button', { name: /first question/i });
  expect(first).toHaveAttribute('aria-expanded', 'true');
  const panel = screen.getByRole('region', { name: /first question/i });
  expect(first).toHaveAttribute('aria-controls', panel.id);
  expect(panel).toHaveTextContent('First answer.');
  expect(screen.queryByText('Second answer.')).not.toBeInTheDocument();
});

test('opening another question closes the previous one', () => {
  render(<FaqAccordion items={items} />);
  fireEvent.click(screen.getByRole('button', { name: /second question/i }));
  expect(screen.getByText('Second answer.')).toBeInTheDocument();
  expect(screen.queryByText('First answer.')).not.toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /first question/i })
  ).toHaveAttribute('aria-expanded', 'false');
});

test('clicking the open question closes it', () => {
  render(<FaqAccordion items={items} />);
  fireEvent.click(screen.getByRole('button', { name: /first question/i }));
  expect(screen.queryByText('First answer.')).not.toBeInTheDocument();
  expect(
    screen.queryByRole('region', { name: /first question/i })
  ).not.toBeInTheDocument();
});

test('arrow, Home, and End keys move focus between headers', () => {
  render(<FaqAccordion items={items} />);
  const first = screen.getByRole('button', { name: /first question/i });
  const second = screen.getByRole('button', { name: /second question/i });
  const third = screen.getByRole('button', { name: /third question/i });

  first.focus();
  fireEvent.keyDown(first, { key: 'ArrowDown' });
  expect(second).toHaveFocus();

  fireEvent.keyDown(second, { key: 'End' });
  expect(third).toHaveFocus();

  // ArrowDown wraps from the last header back to the first.
  fireEvent.keyDown(third, { key: 'ArrowDown' });
  expect(first).toHaveFocus();

  fireEvent.keyDown(first, { key: 'ArrowUp' });
  expect(third).toHaveFocus();

  fireEvent.keyDown(third, { key: 'Home' });
  expect(first).toHaveFocus();
});

test('getNextHeaderIndex handles wrapping and ignores other keys', () => {
  expect(getNextHeaderIndex(0, 'ArrowDown', 3)).toBe(1);
  expect(getNextHeaderIndex(2, 'ArrowDown', 3)).toBe(0);
  expect(getNextHeaderIndex(0, 'ArrowUp', 3)).toBe(2);
  expect(getNextHeaderIndex(1, 'Home', 3)).toBe(0);
  expect(getNextHeaderIndex(1, 'End', 3)).toBe(2);
  expect(getNextHeaderIndex(1, 'Enter', 3)).toBeNull();
  expect(getNextHeaderIndex(0, 'ArrowDown', 0)).toBeNull();
});
