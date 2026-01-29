import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LocalizationProvider } from './localization/LocalizationContext';
import { Layout } from './components/layout/Layout';
import { DiseaseInfoPage } from './pages/DiseaseInfoPage';
import { DailyTipsPage } from './pages/DailyTipsPage';
import { TrackingPage } from './pages/TrackingPage';
import { SocialPage } from './pages/SocialPage';
import { dataService } from './services/dataService';
import './App.css';

function App() {
  useEffect(() => {
    // Initialize data service on app start
    dataService.initialize();
  }, []);

  return (
    <LocalizationProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/disease-info" replace />} />
            <Route path="/disease-info" element={<DiseaseInfoPage />} />
            <Route path="/daily-tips" element={<DailyTipsPage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/social" element={<SocialPage />} />
          </Routes>
        </Layout>
      </Router>
    </LocalizationProvider>
  );
}

export default App;
