import React from 'react';
import { LogoIcon } from '../common/Icons';

const Logo = ({ isExpanded, isUndocked }) => {
  const scale = isUndocked ? 1.1 : 1;

  const logoStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: isExpanded ? 'flex-start' : 'center',
    gap: isUndocked ? 'calc(var(--space-sm) * 1.3)' : 'var(--space-sm)',
    textDecoration: 'none',
    color: 'var(--color-text-primary)',
    width: '100%',
  };

  const logoIconStyles = {
    width: `calc(32px * var(--scale) * ${scale})`,
    height: `calc(32px * var(--scale) * ${scale})`,
    background: 'var(--color-accent)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--color-text-inverse)',
    flexShrink: 0,
  };

  const logoTextStyles = {
    fontSize: isUndocked ? 'calc(var(--font-size-lg) * 1.1)' : 'var(--font-size-lg)',
    fontWeight: 'var(--font-weight-semibold)',
    letterSpacing: '-0.5px',
    whiteSpace: 'nowrap',
    transition: 'opacity var(--transition-fast), width var(--transition-fast)',
    opacity: isExpanded ? 1 : 0,
    width: isExpanded ? 'auto' : 0,
    overflow: 'hidden',
  };

  return (
    <a href="/" style={logoStyles} aria-label="Travelle Home">
      <div style={logoIconStyles} aria-hidden="true">
        <LogoIcon size={isUndocked ? 22 : 18} />
      </div>
      <span style={logoTextStyles}>Component 1</span>
    </a>
  );
};

export default Logo;
