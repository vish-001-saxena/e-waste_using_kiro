import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import CustomerDashboard from './components/CustomerDashboard';
import CollectorDashboard from './components/CollectorDashboard';
import CompanyDashboard from './components/CompanyDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/customer-dashboard" 
          element={
            <ProtectedRoute role="Customer">
              <CustomerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/collector-dashboard" 
          element={
            <ProtectedRoute role="Collector">
              <CollectorDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/company-dashboard" 
          element={
            <ProtectedRoute role="Company">
              <CompanyDashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
