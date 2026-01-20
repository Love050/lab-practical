import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Login from './components/Auth/Login';
import TraineeDashboard from './components/Dashboards/TraineeDashboard';
import TrainerDashboard from './components/Dashboards/TrainerDashboard';
import TechnicianDashboard from './components/Dashboards/TechnicianDashboard';
import AdminDashboard from './components/Dashboards/AdminDashboard';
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
            
            <Route path="/trainee" element={
              <ProtectedRoute allowedRoles={['trainee']}>
                <TraineeDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/trainer" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/technician" element={
              <ProtectedRoute allowedRoles={['technician']}>
                <TechnicianDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/lab-rules/:machineId" element={
              <ProtectedRoute allowedRoles={['trainee']}>
                <LabRulesModule />
              </ProtectedRoute>
            } />
            
            <Route path="/training/:machineId" element={
              <ProtectedRoute allowedRoles={['trainee', 'trainer', 'technician', 'admin']}>
                <TrainingModule />
              </ProtectedRoute>
            } />
            
            <Route path="/test/:machineId" element={
              <ProtectedRoute allowedRoles={['trainee']}>
                <TestModule />
              </ProtectedRoute>
            } />
            
            <Route path="/certificate/:certificateId" element={
              <ProtectedRoute allowedRoles={['trainee', 'trainer', 'technician', 'admin']}>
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
