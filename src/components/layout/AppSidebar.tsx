import { NavLink } from 'react-router-dom';

import { useAppState } from '../../state/useAppState';
import { InterestTreeNav } from './InterestTreeNav';

interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: '/', label: 'Today', end: true },
  { to: '/saved', label: 'Saved' },
  { to: '/graph', label: 'Graph' },
  { to: '/settings', label: 'Settings' },
];

export function AppSidebar() {
  const { interests } = useAppState();

  return (
    <aside className="app-sidebar" aria-label="Primary">
      <div className="app-sidebar__brand">
        <p className="app-sidebar__eyebrow">Desktop Daily Signal</p>
        <p className="app-sidebar__title">Signal</p>
      </div>
      <nav className="app-sidebar__nav" aria-label="Primary navigation">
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
      <InterestTreeNav interests={interests} />
    </aside>
  );
}
