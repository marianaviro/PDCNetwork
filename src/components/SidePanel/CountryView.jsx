import { useMemo } from 'react';
import {
  getProjectsForCountry,
  computeCountryStats,
} from '../../utils/dataProcessing';
import TabNavigation from './TabNavigation';
import InstitutionsTab from './InstitutionsTab';
import ProjectsTab from './ProjectsTab';
import DetailedProjectsTab from './DetailedProjectsTab';
import './CountryView.css';

export default function CountryView({
  country,
  allProjects,
  detailedProjects,
  activeTab,
  onBack,
  onTabChange,
  onProjectClick,
}) {
  const countryProjects = useMemo(
    () => getProjectsForCountry(allProjects, country),
    [allProjects, country]
  );

  const countryDetailedProjects = useMemo(
    () => getProjectsForCountry(detailedProjects, country),
    [detailedProjects, country]
  );

  const stats = useMemo(
    () => computeCountryStats(allProjects, country),
    [allProjects, country]
  );

  const totalProjects = stats.singleCount + stats.multiCount;

  return (
    <div className="country-view">
      {/* Header */}
      <div className="side-panel__section">
        <button className="country-view__back" onClick={onBack}>
          ← Vista General
        </button>
        <h2 className="country-view__name">{country}</h2>
        <p className="country-view__count">
          <span className="country-view__count-accent">{totalProjects}</span> proyectos registrados
        </p>
        <div className="country-view__stats">
          <div className="country-view__stat">
            <span className="country-view__stat-number country-view__stat-number--single">
              {stats.singleCount}
            </span>
            <span className="country-view__stat-label">un país</span>
          </div>
          <div className="country-view__stat">
            <span className="country-view__stat-number country-view__stat-number--multi">
              {stats.multiCount}
            </span>
            <span className="country-view__stat-label">multi-país</span>
          </div>
        </div>
      </div>

      <TabNavigation activeTab={activeTab} onTabChange={onTabChange} />

      <div className="side-panel__section">
        {activeTab === 'institutions' && (
          <InstitutionsTab
            allCountryProjects={countryProjects}
            detailedCountryProjects={countryDetailedProjects}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsTab
            detailedCountryProjects={countryDetailedProjects}
          />
        )}
        {activeTab === 'detailed' && (
          <DetailedProjectsTab
            detailedCountryProjects={countryDetailedProjects}
            onProjectClick={onProjectClick}
          />
        )}
      </div>
    </div>
  );
}
