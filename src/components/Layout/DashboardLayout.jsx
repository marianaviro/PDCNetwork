import './DashboardLayout.css';

export default function DashboardLayout({ header, map, sidePanel }) {
  return (
    <div className="dashboard">
      <header className="dashboard__header">{header}</header>
      <div className="dashboard__body">
        <main className="dashboard__map">{map}</main>
        <aside className="dashboard__panel">{sidePanel}</aside>
      </div>
    </div>
  );
}
