import { Outlet } from 'react-router-dom';

import { AppSidebar } from './AppSidebar';
import { AppTopbar } from './AppTopbar';

export function AppLayout() {
  return (
    <div className="app-frame">
      <AppSidebar />
      <div className="app-panel">
        <AppTopbar />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
