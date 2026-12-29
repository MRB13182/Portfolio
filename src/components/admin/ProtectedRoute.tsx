import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield } from 'lucide-react';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center lg-glass-tier-2 text-[var(--accent-primary)]">
          <Shield className="w-6 h-6 animate-pulse" />
        </div>
        <p className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
          Verifying Session...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
