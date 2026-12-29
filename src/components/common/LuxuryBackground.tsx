import React from 'react';

export const LuxuryBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Lightweight CSS ambient wash (no heavy GPU blur layers) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 15% 8%, var(--ambient-orb-1), transparent 62%), radial-gradient(ellipse 70% 50% at 88% 18%, var(--ambient-orb-2), transparent 60%), radial-gradient(ellipse 65% 48% at 50% 92%, var(--ambient-orb-3), transparent 62%)',
        }}
      />

      {/* Subtle architectural dot texture */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
};
