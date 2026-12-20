import { useMemo, useState } from 'react';

const PROJECTS = [
  { id: 1, name: 'Property Finder', stack: 'Next.js', type: 'Web app', year: 2026 },
  { id: 2, name: 'Nordic Storefront', stack: 'Next.js', type: 'E-commerce', year: 2026 },
  { id: 3, name: 'Task Tracker', stack: 'React', type: 'Practice', year: 2026 },
  { id: 4, name: 'Real Estate Website', stack: 'WordPress', type: 'Client website', year: 2025 },
  { id: 5, name: 'SaaS Landing Page', stack: 'React', type: 'Marketing site', year: 2025 },
  { id: 6, name: 'Restaurant Website', stack: 'WordPress', type: 'Client website', year: 2024 },
];

const COLUMNS = [
  { key: 'name', label: 'Project' },
  { key: 'stack', label: 'Stack' },
  { key: 'type', label: 'Type' },
  { key: 'year', label: 'Year' },
];

export function filterAndSortProjects(projects, query, sortKey, sortDirection) {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? projects.filter((project) =>
        [project.name, project.stack, project.type, String(project.year)]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : [...projects];

  return filtered.sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    const comparison =
      typeof aValue === 'number'
        ? aValue - bValue
        : String(aValue).localeCompare(String(bValue));
    return sortDirection === 'asc' ? comparison : -comparison;
  });
}

function ProjectTable({ projects = PROJECTS }) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const visibleProjects = useMemo(
    () => filterAndSortProjects(projects, query, sortKey, sortDirection),
    [projects, query, sortKey, sortDirection]
  );

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortDirection((direction) => (direction === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  return (
    <section className="project-table" aria-labelledby="project-table-heading">
      <p className="project-table__eyebrow">Practice project</p>
      <h2 id="project-table-heading">Searchable Project Table</h2>
      <p className="project-table__summary">
        Search and sort projects with fully labelled, keyboard-friendly table
        controls.
      </p>

      <div className="project-table__controls">
        <div>
          <label htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Next.js or WordPress"
          />
        </div>
        {query && (
          <button type="button" onClick={() => setQuery('')}>
            Clear search
          </button>
        )}
      </div>

      <p className="project-table__status" aria-live="polite">
        {visibleProjects.length}{' '}
        {visibleProjects.length === 1 ? 'project' : 'projects'} shown
      </p>

      <div className="project-table__scroll">
        <table>
          <caption>Projects that can be searched and sorted by column</caption>
          <thead>
            <tr>
              {COLUMNS.map((column) => {
                const isSorted = sortKey === column.key;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={
                      isSorted
                        ? sortDirection === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : undefined
                    }
                  >
                    <button type="button" onClick={() => handleSort(column.key)}>
                      {column.label}
                      <span aria-hidden="true">
                        {isSorted ? (sortDirection === 'asc' ? ' ↑' : ' ↓') : ''}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleProjects.map((project) => (
              <tr key={project.id}>
                <th scope="row">{project.name}</th>
                <td>{project.stack}</td>
                <td>{project.type}</td>
                <td>{project.year}</td>
              </tr>
            ))}
            {visibleProjects.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length}>
                  No projects match “{query}”. Try a different search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ProjectTable;
