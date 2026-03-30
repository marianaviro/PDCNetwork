import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { COLUMNS } from '../../constants/columnConfig';
import { splitMultiValues, splitWithKnownValues, bucketTeamSize, shortenLifecycleLabel } from '../../utils/dataProcessing';
import { GOVERNANCE_VALUES } from '../../constants/possibleValues';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const name = project[COLUMNS.projectName] || 'Sin nombre';
  const institution = project[COLUMNS.institutionName] || '';
  const institutionType = project[COLUMNS.institutionType] || '';
  const description = project[COLUMNS.descriptionEs] || project[COLUMNS.description] || '';
  const year = project[COLUMNS.yearEnded] || '';
  const role = project[COLUMNS.role] || '';
  const teamSizeLabel = bucketTeamSize(project[COLUMNS.teamSize]) || project[COLUMNS.teamSize] || '';
  const lifecycleStage = shortenLifecycleLabel(project[COLUMNS.lifecycleStage]);
  const mandate = project[COLUMNS.mandate] || '';
  const repositoryDesc = project[COLUMNS.repositoryDescription] || '';

  const governance = splitWithKnownValues(project[COLUMNS.governance] || '', GOVERNANCE_VALUES);
  const teamFunctions = splitMultiValues(project[COLUMNS.teamFunctions]);
  const targetAudience = splitMultiValues(project[COLUMNS.targetAudience]);
  const financing = splitMultiValues(project[COLUMNS.financing]);
  const themes = splitMultiValues(project[COLUMNS.recurringThemes]);
  const methods = splitMultiValues(project[COLUMNS.methods]);
  const documentation = splitMultiValues(project[COLUMNS.documentation]);
  const monitoring = splitMultiValues(project[COLUMNS.projectMonitoring]);
  const postMonitoring = splitMultiValues(project[COLUMNS.postActivityMonitoring]);
  const continuity = splitMultiValues(project[COLUMNS.continuityFactors]);
  const results = splitMultiValues(project[COLUMNS.valuedResults]);
  const success = splitMultiValues(project[COLUMNS.successIndicators]);
  const repositoryExists = project[COLUMNS.repositoryExists] || '';

  const modal = (
    <div className="project-modal__overlay" onClick={onClose}>
      <div className="project-modal" onClick={e => e.stopPropagation()}>
        <button className="project-modal__close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>

        <h2 className="project-modal__title">{name}</h2>
        <p className="project-modal__subtitle">
          {institution}{institutionType ? ` · ${institutionType}` : ''}
        </p>

        {/* Metadata tags */}
        <div className="project-modal__tags">
          {year && <span className="project-modal__tag project-modal__tag--year">{year}</span>}
          {teamSizeLabel && <span className="project-modal__tag project-modal__tag--team">👥 {teamSizeLabel}</span>}
          {lifecycleStage && <span className="project-modal__tag project-modal__tag--stage">{lifecycleStage}</span>}
          {role && <span className="project-modal__tag project-modal__tag--role">{role}</span>}
        </div>

        {/* Description */}
        {description && (
          <div className="project-modal__section project-modal__description">
            <p>{description}</p>
          </div>
        )}

        {/* Mandate */}
        {mandate && (
          <ModalSection title="Mandato / Propósito">
            <p>{mandate}</p>
          </ModalSection>
        )}

        {/* Financing */}
        {financing.length > 0 && (
          <ModalSection title="Financiamiento">
            <p>{financing.join(', ')}</p>
          </ModalSection>
        )}

        {/* Governance */}
        {governance.length > 0 && (
          <ModalSection title="Gobernanza">
            <div className="project-modal__chips">
              {governance.map((g, i) => (
                <span key={i} className="project-modal__chip">{g}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Team functions */}
        {teamFunctions.length > 0 && (
          <ModalSection title="Funciones del equipo">
            <div className="project-modal__chips">
              {teamFunctions.map((f, i) => (
                <span key={i} className="project-modal__chip">{f}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Target audience */}
        {targetAudience.length > 0 && (
          <ModalSection title="Dirigida a">
            <div className="project-modal__chips">
              {targetAudience.map((a, i) => (
                <span key={i} className="project-modal__chip">{a}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Themes */}
        {themes.length > 0 && (
          <ModalSection title="Temas recurrentes">
            <div className="project-modal__chips">
              {themes.map((t, i) => (
                <span key={i} className="project-modal__chip">{t}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Methods */}
        {methods.length > 0 && (
          <ModalSection title="Enfoques y métodos">
            <div className="project-modal__chips">
              {methods.map((m, i) => (
                <span key={i} className="project-modal__chip">{m}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Results */}
        {results.length > 0 && (
          <ModalSection title="Resultados más valorados">
            <div className="project-modal__chips">
              {results.map((r, i) => (
                <span key={i} className="project-modal__chip">{r}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Success indicators */}
        {success.length > 0 && (
          <ModalSection title="Indicadores de éxito">
            <div className="project-modal__chips">
              {success.map((s, i) => (
                <span key={i} className="project-modal__chip">{s}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Continuity factors */}
        {continuity.length > 0 && (
          <ModalSection title="Factores de continuidad">
            <div className="project-modal__chips">
              {continuity.map((c, i) => (
                <span key={i} className="project-modal__chip">{c}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Documentation */}
        {documentation.length > 0 && (
          <ModalSection title="Documentación">
            <div className="project-modal__chips">
              {documentation.map((d, i) => (
                <span key={i} className="project-modal__chip">{d}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Repository */}
        {repositoryExists && (
          <ModalSection title="Repositorio">
            <p>
              <strong>{repositoryExists}</strong>
              {repositoryDesc ? ` — ${repositoryDesc}` : ''}
            </p>
          </ModalSection>
        )}

        {/* Monitoring */}
        {monitoring.length > 0 && (
          <ModalSection title="Seguimiento al proyecto">
            <div className="project-modal__chips">
              {monitoring.map((m, i) => (
                <span key={i} className="project-modal__chip">{m}</span>
              ))}
            </div>
          </ModalSection>
        )}

        {/* Post-activity monitoring */}
        {postMonitoring.length > 0 && (
          <ModalSection title="Seguimiento post-actividades">
            <div className="project-modal__chips">
              {postMonitoring.map((p, i) => (
                <span key={i} className="project-modal__chip">{p}</span>
              ))}
            </div>
          </ModalSection>
        )}
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

function ModalSection({ title, children }) {
  return (
    <div className="project-modal__section">
      <h4 className="project-modal__section-title">{title}</h4>
      {children}
    </div>
  );
}
