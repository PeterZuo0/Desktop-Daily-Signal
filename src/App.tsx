import { HashRouter, Route, Routes } from 'react-router-dom';

import { AppLayout } from './components/layout/AppLayout';
import { GraphPage } from './pages/GraphPage';
import { SavedPage } from './pages/SavedPage';
import { SettingsPage } from './pages/SettingsPage';
import { TodayPage } from './pages/TodayPage';
import { AppStateProvider } from './state/AppStateProvider';

export default function App() {
  return (
    <HashRouter>
      <AppStateProvider>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<TodayPage />} />
            <Route path="saved" element={<SavedPage />} />
            <Route path="graph" element={<GraphPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </AppStateProvider>
    </HashRouter>
  );
}
