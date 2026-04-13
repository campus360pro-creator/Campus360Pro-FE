import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../components/Sidebar';
import { Navbar } from '../../components/Navbar';
import './PageLayout.scss';

export const PageLayout = () => {
  const [navTitle, setNavTitle] = useState('Dashboard');

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title={navTitle} />
        <Outlet context={{ setNavTitle }} />
      </main>
      
      {/* Contextual FAB for Dashboard */}
      <button className="fab-btn bg-gradient-primary">
        <span className="material-symbols-outlined fab-icon">add</span>
        <span className="fab-tooltip">New Admission</span>
      </button>
    </div>
  );
};
