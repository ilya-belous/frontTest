import React from 'react';

const DevToggles = ({ toggles, onToggle }) => {
  const containerStyles = {
    position: 'fixed',
    bottom: 'calc(20px * var(--scale))',
    right: 'calc(20px * var(--scale))',
    display: 'flex',
    flexDirection: 'column',
    gap: 'calc(12px * var(--scale))',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    padding: 'calc(16px * var(--scale))',
    boxShadow: '0 calc(4px * var(--scale)) calc(16px * var(--scale)) var(--color-shadow-elevated)',
    zIndex: 9999,
  };

  const titleStyles = {
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-semibold)',
    color: 'var(--color-text-secondary)',
    marginBottom: 'calc(8px * var(--scale))',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const rowStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 'calc(16px * var(--scale))',
  };

  const labelStyles = {
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-primary)',
    fontWeight: 'var(--font-weight-medium)',
  };

  const toggleContainerStyles = {
    position: 'relative',
    width: 'calc(44px * var(--scale))',
    height: 'calc(24px * var(--scale))',
  };

  const checkboxStyles = {
    position: 'absolute',
    opacity: 0,
    width: '100%',
    height: '100%',
    cursor: 'pointer',
    margin: 0,
    zIndex: 2,
  };

  const sliderStyles = isActive => ({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: isActive ? 'var(--color-accent)' : 'var(--color-border)',
    borderRadius: 'var(--radius-full)',
    transition: 'background-color var(--transition-fast)',
    cursor: 'pointer',
  });

  const thumbStyles = isActive => ({
    position: 'absolute',
    top: 'calc(2px * var(--scale))',
    left: isActive ? 'calc(22px * var(--scale))' : 'calc(2px * var(--scale))',
    width: 'calc(20px * var(--scale))',
    height: 'calc(20px * var(--scale))',
    backgroundColor: 'var(--color-text-inverse)',
    borderRadius: 'var(--radius-full)',
    transition: 'left var(--transition-fast)',
    boxShadow: '0 calc(1px * var(--scale)) calc(3px * var(--scale)) var(--color-shadow)',
    zIndex: 1,
  });

  const Toggle = ({ name, label, isActive }) => (
    <div style={rowStyles}>
      <span style={labelStyles}>{label}</span>
      <div style={toggleContainerStyles}>
        <input
          type="checkbox"
          checked={isActive}
          onChange={() => onToggle(name)}
          style={checkboxStyles}
          aria-label={`Toggle ${label}`}
        />
        <div style={sliderStyles(isActive)} />
        <div style={thumbStyles(isActive)} />
      </div>
    </div>
  );

  return (
    <div style={containerStyles}>
      <div style={titleStyles}>Dev Controls</div>
      <Toggle name="topBar" label="T" isActive={toggles.topBar} />
      <Toggle name="sidebar" label="S" isActive={toggles.sidebar} />
      <Toggle name="chatbar" label="C" isActive={toggles.chatbar} />
    </div>
  );
};

export default DevToggles;
