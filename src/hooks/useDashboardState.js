import { useState, useCallback } from 'react';

export function useDashboardState() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [activeTab, setActiveTab] = useState('institutions');
  const [modalProject, setModalProject] = useState(null);

  const handleCountryClick = useCallback((country) => {
    setSelectedCountry(country);
    setActiveTab('institutions');
  }, []);

  const handleCountryDeselect = useCallback(() => {
    setSelectedCountry(null);
  }, []);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const handleProjectClick = useCallback((project) => {
    setModalProject(project);
  }, []);

  const handleModalClose = useCallback(() => {
    setModalProject(null);
  }, []);

  return {
    selectedCountry,
    activeTab,
    modalProject,
    handleCountryClick,
    handleCountryDeselect,
    handleTabChange,
    handleProjectClick,
    handleModalClose,
  };
}
