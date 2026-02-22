import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { CHAT_MODES, MODE_CONFIG } from '../../constants';
import { getIcon } from '../common/Icons';

const ModeButton = ({ mode, config, isActive, onClick }) => {
  const Icon = getIcon(config.icon);

  const buttonStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-xs)',
    padding: 'var(--space-sm) var(--space-md)',
    borderRadius: 'var(--radius-full)',
    border: `1px solid ${isActive ? config.color : 'var(--color-border)'}`,
    backgroundColor: isActive ? config.color : 'var(--color-bg-secondary)',
    color: isActive ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    minHeight: 'calc(44px * var(--scale))',
    boxShadow: isActive
      ? `0 calc(4px * var(--scale)) calc(16px * var(--scale)) ${config.color}4D`
      : 'none',
  };

  const handleMouseEnter = e => {
    if (!isActive) {
      e.currentTarget.style.borderColor = 'var(--color-accent)';
      e.currentTarget.style.color = 'var(--color-text-primary)';
      e.currentTarget.style.transform = `translateY(calc(-1px * var(--scale)))`;
      e.currentTarget.style.boxShadow = `0 calc(4px * var(--scale)) calc(12px * var(--scale)) var(--color-shadow)`;
    } else {
      e.currentTarget.style.filter = 'brightness(1.1)';
    }
  };

  const handleMouseLeave = e => {
    if (!isActive) {
      e.currentTarget.style.borderColor = 'var(--color-border)';
      e.currentTarget.style.color = 'var(--color-text-secondary)';
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
    } else {
      e.currentTarget.style.filter = 'none';
    }
  };

  return (
    <button
      style={buttonStyles}
      role="tab"
      aria-selected={isActive}
      aria-controls={`${mode}-panel`}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      type="button"
    >
      <Icon size={16} />
      <span>{mode.charAt(0).toUpperCase() + mode.slice(1)}</span>
    </button>
  );
};

const ModeSelector = () => {
  const { currentMode, setMode } = useChat();

  const containerStyles = {
    display: 'flex',
    gap: 'var(--space-sm)',
    justifyContent: 'center',
    flexWrap: 'wrap',
  };

  return (
    <div style={containerStyles} role="tablist" aria-label="Search mode">
      {Object.values(CHAT_MODES).map(mode => (
        <ModeButton
          key={mode}
          mode={mode}
          config={MODE_CONFIG[mode]}
          isActive={currentMode === mode}
          onClick={() => setMode(mode)}
        />
      ))}
    </div>
  );
};

export default ModeSelector;
