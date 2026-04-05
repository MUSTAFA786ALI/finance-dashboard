import React from 'react';
import { Shield, Eye } from 'lucide-react';

export const RoleIndicator = ({ role, showLabel = true }) => {
  const isAdmin = role === 'admin';
  
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${
      isAdmin
        ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
        : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
    }`}>
      {isAdmin ? (
        <>
          <Shield className="w-4 h-4" />
          {showLabel && <span>Admin</span>}
        </>
      ) : (
        <>
          <Eye className="w-4 h-4" />
          {showLabel && <span>Viewer</span>}
        </>
      )}
    </div>
  );
};
