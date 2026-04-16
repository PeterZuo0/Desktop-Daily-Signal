import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Today', end: true },
  { to: '/saved', label: 'Saved' },
  { to: '/graph', label: 'Graph' },
  { to: '/settings', label: 'Settings' },
] as const;

export function AppSidebar() {
  return (
    <aside className="app-sidebar" aria-label="Primary">
      <div className="app-sidebar__brand">
        <p className="app-sidebar__eyebrow">Desktop Daily Signal</p>
        <p className="app-sidebar__title">Signal</p>
      </div>
      <nav className="app-sidebar__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            className={({ isActive }) =>
              isActive ? 'app-sidebar__link app-sidebar__link--active' : 'app-sidebar__link'
            }
            end={item.end}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
