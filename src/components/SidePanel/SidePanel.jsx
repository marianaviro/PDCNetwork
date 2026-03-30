import GeneralOverview from './GeneralOverview';
import CountryView from './CountryView';
import ProjectModal from './ProjectModal';
import './SidePanel.css';

export default function SidePanel({
  allProjects,
  detailedProjects,
  overallStats,
  selectedCountry,
  activeTab,
  modalProject,
  onCountryDeselect,
  onTabChange,
  onProjectClick,
  onModalClose,
}) {
  return (
    <div className="side-panel">
      {selectedCountry ? (
        <CountryView
          country={selectedCountry}
          allProjects={allProjects}
          detailedProjects={detailedProjects}
          activeTab={activeTab}
          onBack={onCountryDeselect}
          onTabChange={onTabChange}
          onProjectClick={onProjectClick}
        />
      ) : (
        <GeneralOverview
          allProjects={allProjects}
          overallStats={overallStats}
        />
      )}

      {modalProject && (
        <ProjectModal
          project={modalProject}
          onClose={onModalClose}
        />
      )}
    </div>
  );
}
