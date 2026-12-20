import { fireEvent, render, screen, within } from '@testing-library/react';
import ProjectTable, { filterAndSortProjects } from './ProjectTable';

const projects = [
  { id: 1, name: 'Beta Shop', stack: 'WordPress', type: 'E-commerce', year: 2024 },
  { id: 2, name: 'Alpha App', stack: 'Next.js', type: 'Web app', year: 2026 },
  { id: 3, name: 'Gamma Site', stack: 'React', type: 'Marketing site', year: 2025 },
];

function bodyRowNames() {
  const rows = screen.getAllByRole('row').slice(1);
  return rows.map((row) => within(row).getAllByRole('rowheader')[0].textContent);
}

test('renders projects sorted by name with an aria-live count', () => {
  render(<ProjectTable projects={projects} />);
  expect(bodyRowNames()).toEqual(['Alpha App', 'Beta Shop', 'Gamma Site']);
  expect(screen.getByText('3 projects shown')).toBeInTheDocument();
  expect(screen.getByRole('columnheader', { name: /project/i })).toHaveAttribute(
    'aria-sort',
    'ascending'
  );
});

test('search filters across project fields and can be cleared', () => {
  render(<ProjectTable projects={projects} />);
  fireEvent.change(screen.getByLabelText(/search projects/i), {
    target: { value: 'wordpress' },
  });
  expect(bodyRowNames()).toEqual(['Beta Shop']);
  expect(screen.getByText('1 project shown')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /clear search/i }));
  expect(bodyRowNames()).toHaveLength(3);
});

test('shows an empty state when nothing matches', () => {
  render(<ProjectTable projects={projects} />);
  fireEvent.change(screen.getByLabelText(/search projects/i), {
    target: { value: 'does-not-exist' },
  });
  expect(screen.getByText(/no projects match/i)).toBeInTheDocument();
  expect(screen.getByText('0 projects shown')).toBeInTheDocument();
});

test('clicking a column sorts it, clicking again reverses the order', () => {
  render(<ProjectTable projects={projects} />);
  fireEvent.click(screen.getByRole('button', { name: /^year/i }));
  expect(bodyRowNames()).toEqual(['Beta Shop', 'Gamma Site', 'Alpha App']);
  expect(screen.getByRole('columnheader', { name: /year/i })).toHaveAttribute(
    'aria-sort',
    'ascending'
  );

  fireEvent.click(screen.getByRole('button', { name: /^year/i }));
  expect(bodyRowNames()).toEqual(['Alpha App', 'Gamma Site', 'Beta Shop']);
  expect(screen.getByRole('columnheader', { name: /year/i })).toHaveAttribute(
    'aria-sort',
    'descending'
  );
});

test('filterAndSortProjects does not mutate the input array', () => {
  const input = [...projects];
  const result = filterAndSortProjects(input, '', 'year', 'desc');
  expect(result.map((project) => project.name)).toEqual([
    'Alpha App',
    'Gamma Site',
    'Beta Shop',
  ]);
  expect(input.map((project) => project.name)).toEqual([
    'Beta Shop',
    'Alpha App',
    'Gamma Site',
  ]);
});
