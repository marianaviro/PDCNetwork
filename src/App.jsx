import { useMemo } from 'react';
import { useSurveyData } from './hooks/useSurveyData';
import { useDashboardState } from './hooks/useDashboardState';
import { computeOverallStats } from './utils/dataProcessing';
import DashboardLayout from './components/Layout/DashboardLayout';
import BubbleMap from './components/Map/BubbleMap';
import SidePanel from './components/SidePanel/SidePanel';

export default function App() {
  const { allProjects, detailedProjects, loading, error } = useSurveyData();
  const {
    selectedCountry,
    activeTab,
    modalProject,
    handleCountryClick,
    handleCountryDeselect,
    handleTabChange,
    handleProjectClick,
    handleModalClose,
  } = useDashboardState();

  const overallStats = useMemo(
    () => computeOverallStats(allProjects),
    [allProjects]
  );

  const totalProjects = overallStats.singleCountryProjectCount + overallStats.multiCountryProjectCount;

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p>Cargando datos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p>Error al cargar datos: {error}</p>
      </div>
    );
  }

  const header = (
    <>
      <div className="dashboard__header-logo">
        <span className="dashboard__header-title">
          Mapa del Diseño Público en <strong>América Latina</strong>
        </span>
      </div>
      <div className="dashboard__header-stats">
        <span className="dashboard__header-badge dashboard__header-badge--accent">
          {totalProjects} Proyectos
        </span>
      </div>
    </>
  );

  return (
    <DashboardLayout
      header={header}
      map={
        <BubbleMap
          allProjects={allProjects}
          selectedCountry={selectedCountry}
          onCountryClick={handleCountryClick}
        />
      }
      sidePanel={
        <SidePanel
          allProjects={allProjects}
          detailedProjects={detailedProjects}
          overallStats={overallStats}
          selectedCountry={selectedCountry}
          activeTab={activeTab}
          modalProject={modalProject}
          onCountryDeselect={handleCountryDeselect}
          onTabChange={handleTabChange}
          onProjectClick={handleProjectClick}
          onModalClose={handleModalClose}
        />
      }
    />
  );
}
