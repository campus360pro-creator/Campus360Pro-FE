import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.scss';

const navItems = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/applications', label: 'Applications', icon: 'description' },
  { path: '/admission', label: 'Admission', icon: 'person_add' },
  { path: '/employees', label: 'Employees', icon: 'group' },
  { path: '/financial-services', label: 'Financial Services', icon: 'payments' },
  { path: '/academics', label: 'Academics', icon: 'school' },
  { path: '/user-management', label: 'User Management', icon: 'manage_accounts' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
];

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Campus360Pro</h1>
        <p>Institutional Management</p>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="branch-btn bg-gradient-primary">
          <span className="material-symbols-outlined shrink-icon">account_tree</span>
          Select Branch
        </button>
      </div>
    </aside>
  );
};
