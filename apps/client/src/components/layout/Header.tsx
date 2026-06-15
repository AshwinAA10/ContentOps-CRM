import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { NavLink } from 'react-router-dom';

export const Header: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { user } = useAuthStore();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <NavLink to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-semibold text-indigo-600">ContentOps CRM</span>
            </NavLink>
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <span className="text-gray-700">
                  {user.firstName} {user.lastName} ({user.role})
                </span>
                <button
                  onClick={onLogout}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};