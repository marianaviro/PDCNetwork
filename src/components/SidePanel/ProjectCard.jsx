import { COLUMNS } from '../../constants/columnConfig';
import { bucketTeamSize } from '../../utils/dataProcessing';
import './ProjectCard.css';

export default function ProjectCard({ project, onClick }) {
  const name = project[COLUMNS.projectName] || 'Sin nombre';
  const description = project[COLUMNS.descriptionEs] || project[COLUMNS.description] || '';
  const institutionType = project[COLUMNS.institutionType] || '';
  const year = project[COLUMNS.yearEnded] || '';
  const teamSizeRaw = project[COLUMNS.teamSize];
  const teamSizeLabel = bucketTeamSize(teamSizeRaw);

  const truncatedDescription = description.length > 120
    ? description.slice(0, 120) + '…'
    : description;

  return (
    <div className="project-card" onClick={onClick} role="button" tabIndex={0}>
      <h4 className="project-card__name">{name}</h4>
      {truncatedDescription && (
        <p className="project-card__description">{truncatedDescription}</p>
      )}
      <div className="project-card__tags">
        {institutionType && (
          <span className="project-card__tag project-card__tag--institution">
            {institutionType}
          </span>
        )}
        {year && (
          <span className="project-card__tag project-card__tag--year">
            {year}
          </span>
        )}
        {teamSizeLabel && (
          <span className="project-card__tag project-card__tag--team">
            👥 {teamSizeLabel}
          </span>
        )}
      </div>
    </div>
  );
}
