
import React from 'react';
import { NavLink } from 'react-router-dom';
import { ICONS } from '../constants';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: ICONS.DASHBOARD },
  { path: '/tasks', label: 'Tasks', icon: ICONS.TASKS },
  { path: '/notes', label: 'Notes', icon: ICONS.NOTES },
  { path: '/documents', label: 'Documents', icon: ICONS.DOCUMENTS },
  { path: '/chat', label: 'Chat', icon: ICONS.CHAT },
];

const Sidebar: React.FC = () => {
  const linkClasses = "flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors";
  const activeLinkClasses = "bg-primary text-primary-foreground";
  const inactiveLinkClasses = "text-muted-foreground hover:bg-accent hover:text-accent-foreground";

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border bg-card p-4 flex flex-col">
      <div className="flex items-center h-16 px-2">
        <ICONS.SPARKLES className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold ml-2">ISAAC</h1>
      </div>
      <nav className="mt-6 flex flex-col space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-4 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} ISAAC Corp.</p>
        <p>Intelligent System for Advanced Automation & Collaboration</p>
      </div>
    </aside>
  );
};

export default Sidebar;
