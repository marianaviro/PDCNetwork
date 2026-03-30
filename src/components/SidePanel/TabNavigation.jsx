import './TabNavigation.css';

const TABS = [
  { id: 'institutions', label: 'Instituciones' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'detailed', label: 'Proyectos detallados' },
];

export default function TabNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`tab-nav__button ${activeTab === tab.id ? 'tab-nav__button--active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
