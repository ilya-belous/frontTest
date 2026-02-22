import React from 'react';
import { getIcon } from '../common/Icons';

const NavItem = ({ item, isActive, isExpanded, isUndocked, onClick }) => {
  const Icon = getIcon(item.icon);

  const navLinkStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: isExpanded ? 'flex-start' : 'center',
    gap: isUndocked ? 'calc(var(--space-sm) * 1.3)' : 'var(--space-sm)',
    padding: isUndocked
      ? 'calc(var(--space-sm) * 1.2) calc(var(--space-md) * 1.3)'
      : isExpanded
        ? 'var(--space-sm) var(--space-md)'
        : 'var(--space-sm)',
    borderRadius: 'var(--radius-md)',
    color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
    textDecoration: 'none',
    fontSize: isUndocked ? 'calc(var(--font-size-sm) * 1.1)' : 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    transition: 'background-color var(--transition-fast), color var(--transition-fast)',
    position: 'relative',
    minHeight: isUndocked ? 'calc(48px * var(--scale))' : 'calc(44px * var(--scale))',
    backgroundColor: isActive ? 'var(--color-accent-light)' : 'transparent',
    marginBottom: isUndocked ? 'calc(var(--space-xs) * 1.5)' : 'var(--space-xs)',
  };

  const activeIndicatorStyles = {
    content: '""',
    position: 'absolute',
    left: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    width: isUndocked ? 'calc(4px * var(--scale))' : 'calc(3px * var(--scale))',
    height: isUndocked ? 'calc(24px * var(--scale))' : 'calc(20px * var(--scale))',
    backgroundColor: 'var(--color-accent)',
    borderRadius: '0 calc(2px * var(--scale)) calc(2px * var(--scale)) 0',
    display: isActive ? 'block' : 'none',
  };

  const navTextStyles = {
    whiteSpace: 'nowrap',
    transition: 'opacity var(--transition-fast)',
    opacity: isExpanded ? 1 : 0,
    width: isExpanded ? 'auto' : 0,
    overflow: 'hidden',
  };

  const handleMouseEnter = e => {
    if (!isActive) {
      e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
      e.currentTarget.style.color = 'var(--color-text-primary)';
    }
  };

  const handleMouseLeave = e => {
    e.currentTarget.style.backgroundColor = isActive ? 'var(--color-accent-light)' : 'transparent';
    e.currentTarget.style.color = isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)';
  };

  return (
    <li style={{ listStyle: 'none' }} role="none">
      <a
        href={item.href}
        style={navLinkStyles}
        role="menuitem"
        aria-current={isActive ? 'page' : undefined}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span style={activeIndicatorStyles} />
        {Icon && <Icon size={isUndocked ? 24 : 20} />}
        <span style={navTextStyles}>{item.label}</span>
        {item.badge && isExpanded && <span className="sr-only">{item.badge} unread messages</span>}
      </a>
    </li>
  );
};

export default NavItem;
