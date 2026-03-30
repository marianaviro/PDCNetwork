import { useState, useMemo } from 'react';
import { COLUMNS } from '../../constants/columnConfig';
import ProjectCard from './ProjectCard';
import './DetailedProjectsTab.css';

export default function DetailedProjectsTab({ detailedCountryProjects, onProjectClick }) {
  const [filterText, setFilterText] = useState('');

  const filteredProjects = useMemo(() => {
    if (!filterText.trim()) return detailedCountryProjects;
    const lower = filterText.toLowerCase();
    return detailedCountryProjects.filter(project => {
      const name = (project[COLUMNS.projectName] || '').toLowerCase();
      const desc = (project[COLUMNS.descriptionEs] || project[COLUMNS.description] || '').toLowerCase();
      const institution = (project[COLUMNS.institutionName] || '').toLowerCase();
      return name.includes(lower) || desc.includes(lower) || institution.includes(lower);
    });
  }, [detailedCountryProjects, filterText]);

  if (detailedCountryProjects.length === 0) {
    return (
      <div className="detailed-projects-tab">
        <p className="detailed-projects-tab__empty">
          No hay proyectos detallados para este país.
        </p>
      </div>
    );
  }

  return (
    <div className="detailed-projects-tab">
      <input
        type="text"
        className="detailed-projects-tab__filter"
        placeholder="Filtrar proyectos…"
        value={filterText}
        onChange={e => setFilterText(e.target.value)}
      />
      <p className="detailed-projects-tab__count">
        Mostrando {filteredProjects.length} de {detailedCountryProjects.length}
      </p>
      <div className="detailed-projects-tab__list">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project[COLUMNS.projectId] || index}
            project={project}
            onClick={() => onProjectClick(project)}
          />
        ))}
      </div>
    </div>
  );
}
