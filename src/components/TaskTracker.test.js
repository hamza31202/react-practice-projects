import { fireEvent, render, screen } from '@testing-library/react';
import TaskTracker from './TaskTracker';

beforeEach(() => {
  window.localStorage.clear();
});

test('adds a task through the form and clears the input', () => {
  render(<TaskTracker />);
  const input = screen.getByLabelText(/new task/i);
  fireEvent.change(input, { target: { value: 'Practise controlled forms' } });
  fireEvent.click(screen.getByRole('button', { name: /add task/i }));

  expect(screen.getByText('Practise controlled forms')).toBeInTheDocument();
  expect(input).toHaveValue('');
});

test('does not add a blank task', () => {
  render(<TaskTracker />);
  const addButton = screen.getByRole('button', { name: /add task/i });
  expect(addButton).toBeDisabled();
  fireEvent.change(screen.getByLabelText(/new task/i), {
    target: { value: '   ' },
  });
  expect(addButton).toBeDisabled();
});

test('filters completed tasks and clears them', () => {
  render(<TaskTracker />);
  fireEvent.click(screen.getByRole('button', { name: 'Completed' }));
  expect(
    screen.getByText('Review the component structure')
  ).toBeInTheDocument();
  expect(
    screen.queryByText('Add a task with the form above')
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /clear completed/i }));
  expect(
    screen.getByText(/no completed tasks yet/i)
  ).toBeInTheDocument();
});

test('toggling a checkbox updates the active count', () => {
  render(<TaskTracker />);
  expect(screen.getByText(/2 active · 1 completed/i)).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole('checkbox', { name: /add a task with the form above/i })
  );
  expect(screen.getByText(/1 active · 2 completed/i)).toBeInTheDocument();
});

test('deletes a task and persists the list to localStorage', () => {
  render(<TaskTracker />);
  fireEvent.click(
    screen.getByRole('button', {
      name: /delete task: try the active and completed filters/i,
    })
  );
  expect(
    screen.queryByText('Try the Active and Completed filters')
  ).not.toBeInTheDocument();

  const saved = JSON.parse(window.localStorage.getItem('react-practice-tasks'));
  expect(saved).toHaveLength(2);
  expect(saved.map((task) => task.title)).not.toContain(
    'Try the Active and Completed filters'
  );
});
