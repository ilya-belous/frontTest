import React from 'react';

const UserProfile = ({ isExpanded, isUndocked }) => {
  const scale = isUndocked ? 1.1 : 1;

  const userProfileStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: isExpanded ? 'flex-start' : 'center',
    gap: isUndocked ? 'calc(var(--space-sm) * 1.3)' : 'var(--space-sm)',
    padding: isUndocked ? 'calc(var(--space-sm) * 1.2)' : 'var(--space-sm)',
    borderRadius: 'var(--radius-md)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color var(--transition-fast)',
    minHeight: isUndocked ? 'calc(48px * var(--scale))' : 'calc(44px * var(--scale))',
  };

  const avatarStyles = {
    width: `calc(32px * var(--scale) * ${scale})`,
    height: `calc(32px * var(--scale) * ${scale})`,
    borderRadius: 'var(--radius-full)',
    background: 'linear-gradient(135deg, var(--color-accent), #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--color-text-inverse)',
    fontSize: isUndocked ? 'calc(var(--font-size-xs) * 1.1)' : 'var(--font-size-xs)',
    fontWeight: 'var(--font-weight-semibold)',
    flexShrink: 0,
    lineHeight: 1,
  };

  const userInfoStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    overflow: 'hidden',
    transition: 'opacity var(--transition-fast), width var(--transition-fast)',
    opacity: isExpanded ? 1 : 0,
    width: isExpanded ? 'auto' : 0,
  };

  const userNameStyles = {
    fontSize: isUndocked ? 'calc(var(--font-size-sm) * 1.1)' : 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    color: 'var(--color-text-primary)',
    whiteSpace: 'nowrap',
  };

  const handleMouseEnter = e => {
    e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
  };

  const handleMouseLeave = e => {
    e.currentTarget.style.backgroundColor = 'transparent';
  };

  return (
    <button
      style={userProfileStyles}
      aria-label="User profile: Alex Chen"
      type="button"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={avatarStyles} aria-hidden="true">
        <span>AC</span>
      </div>
      <div style={userInfoStyles}>
        <span style={userNameStyles}>Alex Chen</span>
      </div>
    </button>
  );
};

export default UserProfile;
