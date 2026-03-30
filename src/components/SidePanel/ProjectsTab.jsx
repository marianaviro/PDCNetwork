import { useMemo } from 'react';
import { COLUMNS, COLUMN_TITLES } from '../../constants/columnConfig';
import {
  countTeamSizeBuckets,
  countGovernance,
  countLifecycleStages,
} from '../../utils/dataProcessing';
import HorizontalBarChart from '../Charts/HorizontalBarChart';
import DonutChart from '../Charts/DonutChart';

export default function ProjectsTab({ detailedCountryProjects }) {
  const teamSizeData = useMemo(
    () => countTeamSizeBuckets(detailedCountryProjects),
    [detailedCountryProjects]
  );

  const governanceData = useMemo(
    () => countGovernance(detailedCountryProjects),
    [detailedCountryProjects]
  );

  const lifecycleData = useMemo(
    () => countLifecycleStages(detailedCountryProjects),
    [detailedCountryProjects]
  );

  return (
    <div className="projects-tab">
      <HorizontalBarChart
        data={teamSizeData}
        title={COLUMN_TITLES.teamSize}
      />
      <DonutChart
        data={governanceData}
        title={COLUMN_TITLES.governance}
      />
      <HorizontalBarChart
        data={lifecycleData}
        title={COLUMN_TITLES.lifecycleStage}
      />
    </div>
  );
}
