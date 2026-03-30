import { useMemo } from 'react';
import { COLUMNS, COLUMN_TITLES } from '../../constants/columnConfig';
import {
  countSingleValues,
  countMultiValues,
  countGovernance,
} from '../../utils/dataProcessing';
import HorizontalBarChart from '../Charts/HorizontalBarChart';
import DonutChart from '../Charts/DonutChart';

export default function InstitutionsTab({ allCountryProjects, detailedCountryProjects }) {
  // Institution type uses ALL projects for the country
  const institutionTypeData = useMemo(
    () => countSingleValues(allCountryProjects, COLUMNS.institutionType),
    [allCountryProjects]
  );

  // All other charts use DETAILED projects
  const teamFunctionsData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.teamFunctions),
    [detailedCountryProjects]
  );

  const targetAudienceData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.targetAudience),
    [detailedCountryProjects]
  );

  const recurringThemesData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.recurringThemes),
    [detailedCountryProjects]
  );

  const methodsData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.methods),
    [detailedCountryProjects]
  );

  const financingData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.financing),
    [detailedCountryProjects]
  );

  const continuityData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.continuityFactors),
    [detailedCountryProjects]
  );

  const valuedResultsData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.valuedResults),
    [detailedCountryProjects]
  );

  const successIndicatorsData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.successIndicators),
    [detailedCountryProjects]
  );

  const documentationData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.documentation),
    [detailedCountryProjects]
  );

  const repositoryData = useMemo(
    () => countSingleValues(detailedCountryProjects, COLUMNS.repositoryExists),
    [detailedCountryProjects]
  );

  const projectMonitoringData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.projectMonitoring),
    [detailedCountryProjects]
  );

  const postActivityData = useMemo(
    () => countMultiValues(detailedCountryProjects, COLUMNS.postActivityMonitoring),
    [detailedCountryProjects]
  );

  return (
    <div className="institutions-tab">
      <HorizontalBarChart
        data={institutionTypeData}
        title={COLUMN_TITLES.institutionType}
      />
      <HorizontalBarChart
        data={teamFunctionsData}
        title={COLUMN_TITLES.teamFunctions}
      />
      <HorizontalBarChart
        data={targetAudienceData}
        title={COLUMN_TITLES.targetAudience}
      />
      <HorizontalBarChart
        data={recurringThemesData}
        title={COLUMN_TITLES.recurringThemes}
      />
      <HorizontalBarChart
        data={methodsData}
        title={COLUMN_TITLES.methods}
      />
      <HorizontalBarChart
        data={financingData}
        title={COLUMN_TITLES.financing}
      />
      <HorizontalBarChart
        data={continuityData}
        title={COLUMN_TITLES.continuityFactors}
      />
      <HorizontalBarChart
        data={valuedResultsData}
        title={COLUMN_TITLES.valuedResults}
      />
      <HorizontalBarChart
        data={successIndicatorsData}
        title={COLUMN_TITLES.successIndicators}
      />
      <HorizontalBarChart
        data={documentationData}
        title={COLUMN_TITLES.documentation}
      />
      <DonutChart
        data={repositoryData}
        title={COLUMN_TITLES.repositoryExists}
      />
      <HorizontalBarChart
        data={projectMonitoringData}
        title={COLUMN_TITLES.projectMonitoring}
      />
      <HorizontalBarChart
        data={postActivityData}
        title={COLUMN_TITLES.postActivityMonitoring}
      />
    </div>
  );
}
