import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme';
import { PremiumLayout } from './components/layout/PremiumLayout';
import { Dashboard } from './pages/Dashboard';
import { AssetLibrary } from './pages/AssetLibrary';
import { Scheduler } from './pages/Scheduler';
import { Campaigns } from './pages/Campaigns';
import { Analytics } from './pages/Analytics';
import { Approvals } from './pages/Approvals';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { useAuthStore } from './store/authStore';
import { ToastProvider } from './components/ui/Toast';
import { Agencies } from './pages/Agencies';
import { Team } from './pages/Team';
import { Settings } from './pages/Settings';
import { Repurpose } from './pages/Repurpose';
import { ABTesting } from './pages/ABTesting';
import { Review } from './pages/Review';
import { Predictions } from './pages/Predictions';

function AppRoutes() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/review/:id" element={<Review />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <PremiumLayout>
      <Routes>
        <Route path="/review/:id" element={<Review />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/assets" element={<AssetLibrary />} />
        <Route path="/scheduler" element={<Scheduler />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/approvals" element={<Approvals />} />
        <Route path="/agencies" element={<Agencies />} />
        <Route path="/team" element={<Team />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/repurpose" element={<Repurpose />} />
        <Route path="/ab-testing" element={<ABTesting />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PremiumLayout>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;