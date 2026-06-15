import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const Sidebar: React.FC = () => {
  const { user } = useAuthStore();

  // We'll conditionally show admin-only links if needed
  const isAdmin = user?.role === 'ADMIN';

  return (
    <aside className="w-64 bg-white border-r border-gray-200">
      <div className="px-4 pt-5 pb-4">
        <NavLink to="/" className="flex items-center space-x-3 text-gray-900 hover:bg-gray-50">
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L11 9.586V7a1 1 0 10-2 0v2.586l-.293-.293z" clipRule="evenodd" />
          </svg>
          <span className="font-medium">Dashboard</span>
        </NavLink>
      </div>
      <nav className="mt-5 space-y-1">
        <NavLink
          to="/assets"
          className={({ isActive }) => `
            flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium
            ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
          `}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 002-2V6a2 2 0 00-2-2H4zM2 8a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" clipRule="evenodd" />
          </svg>
          <span>Asset Library</span>
        </NavLink>

        <NavLink
          to="/scheduler"
          className={({ isActive }) => `
            flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium
            ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
          `}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L11 9.586V7a1 1 0 10-2 0v2.586l-.293-.293z" clipRule="evenodd" />
          </svg>
          <span>Scheduler</span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) => `
            flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium
            ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
          `}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M13 2H3a2 2 0 00-2 2v2h2V4h10V2zm-1 12a2 2 0 100-4 2 2 0 000 4zm4-8a2 2 0 100-4 2 2 0 000 4zm-4 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span>Analytics</span>
        </NavLink>

        {isAdmin && (
          <>
            <NavLink
              to="/agencies"
              className={({ isActive }) => `
                flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium
                ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
              `}
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 002-2V6a2 2 0 00-2-2H4zM2 8a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" clipRule="evenodd" />
              </svg>
              <span>Agencies</span>
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};