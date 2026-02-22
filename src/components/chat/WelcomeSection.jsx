import React from 'react';

const WelcomeSection = () => {
  return (
    <div
      style={{
        textAlign: 'center',
        animation: 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <h2
        style={{
          fontSize: 'calc(var(--font-size-4xl) * 1.4)',
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-text-primary)', // Black in light, white in dark
          letterSpacing: '-1px',
        }}
      >
        Travelle
      </h2>
    </div>
  );
};

export default WelcomeSection;
