import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

// Pages
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding'; // Will house step 1 & 2
import PathSelection from './pages/PathSelection';
import Prescription from './pages/Prescription';
import Questionnaire from './pages/Questionnaire';
import DietaryProfile from './pages/DietaryProfile';
import Results from './pages/Results';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        {/* Onboarding Flow */}
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/path-selection" element={<PathSelection />} />
        
        {/* Paths */}
        <Route path="/prescription" element={<Prescription />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
        
        {/* Final Steps before Dashboard */}
        <Route path="/dietary-profile" element={<DietaryProfile />} />
        <Route path="/results" element={<Results />} />
        
        {/* Main App */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
