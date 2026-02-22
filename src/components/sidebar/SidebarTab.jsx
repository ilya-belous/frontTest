import React from 'react';
import { CollapseLeftIcon, ExpandRightIcon } from '../common/Icons';

const SidebarTab = ({ isExpanded, onClick, isDocked, isUndocked }) => {
  if (!isDocked && !isUndocked) return null;

  const Icon = isExpanded ? CollapseLeftIcon : ExpandRightIcon;

  const tabStyles = {
    position: 'absolute',
    right: isUndocked ? 'calc(-24px * var(--scale))' : 'calc(-20px * var(--scale))',
    top: '50%',
    transform: 'translateY(-50%)',
    width: isUndocked ? 'calc(24px * var(--scale))' : 'calc(20px * var(--scale))',
    height: isUndocked ? 'calc(72px * var(--scale))' : 'calc(60px * var(--scale))',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border)',
    borderLeft: 'none',
    borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    boxShadow: 'calc(2px * var(--scale)) 0 calc(8px * var(--scale)) var(--color-shadow)',
    zIndex: 10,
  };

  const handleMouseEnter = e => {
    e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
    const expandAmount = isUndocked ? 'calc(28px * var(--scale))' : 'calc(24px * var(--scale))';
    const rightPos = isUndocked ? 'calc(-28px * var(--scale))' : 'calc(-24px * var(--scale))';
    e.currentTarget.style.width = expandAmount;
    e.currentTarget.style.right = rightPos;
  };

  const handleMouseLeave = e => {
    e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
    const normalAmount = isUndocked ? 'calc(24px * var(--scale))' : 'calc(20px * var(--scale))';
    const rightPos = isUndocked ? 'calc(-24px * var(--scale))' : 'calc(-20px * var(--scale))';
    e.currentTarget.style.width = normalAmount;
    e.currentTarget.style.right = rightPos;
  };

  return (
    <button
      style={tabStyles}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
      title={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
      type="button"
    >
      <Icon size={isUndocked ? 16 : 12} />
    </button>
  );
};

export default SidebarTab;
