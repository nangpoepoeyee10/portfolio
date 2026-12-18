'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Project } from '@/data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState('All projects');
  const [query, setQuery] = useState('');
  const [technology, setTechnology] = useState('All technologies');

  const categories = ['All projects', ...new Set(projects.map((p) => p.group))];
  const technologies = [...new Set(projects.flatMap((p) => p.technologies))];

  const filtered = projects.filter(
    (p) =>
      (category === 'All projects' || p.group === category) &&
      (technology === 'All technologies' || p.technologies.includes(technology)) &&
      `${p.title} ${p.category} ${p.description} ${p.features.join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <>
      <div className="project-toolbar">
        <div className="filter-chips" aria-label="Filter projects by category">
          {categories.map((c) => {
            const count =
              c === 'All projects' ? projects.length : projects.filter((p) => p.group === c).length;
            return (
              <button
                type="button"
                key={c}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="project-search-row">
          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <input
              aria-label="Search projects"
              placeholder="Search by project name, industry, or feature…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={15} />
              </button>
            )}
          </label>

          {technologies.length > 0 && (
            <label className="tech-select">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <select
                aria-label="Filter by confirmed technology"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
              >
                <option>All technologies</option>
                {technologies.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      <p className="result-count" role="status">
        Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
      </p>

      <div className="project-grid">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      {!filtered.length && (
        <div className="empty-state">
          <Search size={28} />
          <h3>No projects found</h3>
          <p>Try another keyword or reset the category filter.</p>
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              setQuery('');
              setCategory('All projects');
              setTechnology('All technologies');
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}
