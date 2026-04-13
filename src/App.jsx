import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageLayout } from './layout/PageLayout';
import { Dashboard } from './pages/Dashboard';
import { Admission } from './pages/Admission';
import { AdmissionsDirectory } from './pages/AdmissionsDirectory';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="admission" element={<Admission />} />
          <Route path="applications" element={<AdmissionsDirectory />} />
          <Route path="employees" element={<div>Employees Page</div>} />
          <Route path="financial-services" element={<div>Financial Services</div>} />
          <Route path="academics" element={<div>Academics Page</div>} />
          <Route path="user-management" element={<div>User Management</div>} />
          <Route path="settings" element={<div>Settings Page</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
