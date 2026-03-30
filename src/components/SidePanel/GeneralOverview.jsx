import { useMemo } from 'react';
import { COLUMNS, COLUMN_TITLES } from '../../constants/columnConfig';
import { countRoles, countSingleValues } from '../../utils/dataProcessing';
import HorizontalBarChart from '../Charts/HorizontalBarChart';
import './GeneralOverview.css';

export default function GeneralOverview({ allProjects, overallStats }) {
  const roleData = useMemo(() => countRoles(allProjects), [allProjects]);

  const institutionTypeData = useMemo(
    () => countSingleValues(allProjects, COLUMNS.institutionType),
    [allProjects]
  );

  return (
    <div className="general-overview">
      <div className="side-panel__section">
        <h2 className="side-panel__section-title">Vista general</h2>
        <p className="side-panel__section-subtitle">
          {overallStats.singleCountryProjectCount + overallStats.multiCountryProjectCount} proyectos
        </p>

        <div className="general-overview__stats">
          <div className="general-overview__stat-card general-overview__stat-card--single">
            <span className="general-overview__stat-number">
              {overallStats.singleCountryProjectCount}
            </span>
            <span className="general-overview__stat-label">Proyectos de un país</span>
            <span className="general-overview__stat-sub">
              {overallStats.singleCountryCount} países
            </span>
          </div>
          <div className="general-overview__stat-card general-overview__stat-card--multi">
            <span className="general-overview__stat-number">
              {overallStats.multiCountryProjectCount}
            </span>
            <span className="general-overview__stat-label">Proyectos multi-país</span>
            <span className="general-overview__stat-sub">
              {overallStats.multiCountryCount} países
            </span>
          </div>
        </div>
      </div>

      <div className="side-panel__section">
        <HorizontalBarChart
          data={roleData}
          title={COLUMN_TITLES.role}
        />
      </div>

      <div className="side-panel__section">
        <HorizontalBarChart
          data={institutionTypeData}
          title={COLUMN_TITLES.institutionType}
        />
      </div>
    </div>
  );
}
