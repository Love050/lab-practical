import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Login from './components/Auth/Login';
import ProfileSetup from './components/Profile/ProfileSetup';
import TraineeDashboard from './components/Dashboards/TraineeDashboard';
import TrainingModule from './components/Training/TrainingModule';
import LabRulesModule from './components/Training/LabRulesModule';
import TestModule from './components/Testing/TestModule';
import CertificateView from './components/Certification/CertificateView';
import ProtectedRoute from './components/Auth/ProtectedRoute';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/profile-setup" element={
              <ProtectedRoute>
                <ProfileSetup />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <TraineeDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/lab-rules/:machineId" element={
              <ProtectedRoute>
                <LabRulesModule />
              </ProtectedRoute>
            } />
            
            <Route path="/training/:machineId" element={
              <ProtectedRoute>
                <TrainingModule />
              </ProtectedRoute>
            } />
            
            <Route path="/test/:machineId" element={
              <ProtectedRoute>
                <TestModule />
              </ProtectedRoute>
            } />
            
            <Route path="/certificate/:certificateId" element={
              <ProtectedRoute>
                <CertificateView />
              </ProtectedRoute>
            } />
            
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
