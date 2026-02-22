import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useSidebar } from '../contexts/SidebarContext';
import { MenuIcon, SunIcon, MoonIcon } from './common/Icons';
import Button from './common/Button';

const TopBar = () => {
  const { isDark, toggle } = useTheme();
  const { isMobile, toggleMobile } = useSidebar();

  const topBarStyles = {
    height: 'var(--top-bar-height)',
    padding: '0 var(--space-lg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'var(--glass-bg)',
    backdropFilter: 'blur(var(--glass-blur))',
    WebkitBackdropFilter: 'blur(var(--glass-blur))',
    borderBottom: '1px solid var(--color-border)',
    position: 'sticky',
    top: 0,
    zIndex: 'var(--z-sticky)',
  };

  const leftSectionStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-md)',
  };

  const rightSectionStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-md)',
  };

  const pageTitleStyles = {
    fontSize: 'var(--font-size-xl)',
    fontWeight: 'var(--font-weight-semibold)',
    letterSpacing: '-0.5px',
  };

  const mobileToggleStyles = {
    display: isMobile ? 'flex' : 'none',
    minWidth: 'calc(44px * var(--scale))',
    minHeight: 'calc(44px * var(--scale))',
  };

  const themeToggleStyles = {
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-bg-secondary)',
    transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
    minWidth: 'calc(44px * var(--scale))',
    minHeight: 'calc(44px * var(--scale))',
  };

  return (
    <header style={topBarStyles} role="banner">
      <div style={leftSectionStyles}>
        <div style={mobileToggleStyles}>
          <Button
            variant="icon"
            icon={MenuIcon}
            onClick={toggleMobile}
            aria-label="Toggle sidebar"
            title="Toggle sidebar"
            aria-expanded={false}
            aria-controls="sidebar"
          />
        </div>
        <h1 style={pageTitleStyles}>Test Component</h1>
      </div>

      <div style={rightSectionStyles}>
        <Button
          variant="icon"
          icon={isDark ? MoonIcon : SunIcon}
          onClick={toggle}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={themeToggleStyles}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.boxShadow = `0 0 0 calc(3px * var(--scale)) var(--color-accent-light)`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--color-border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
      </div>
    </header>
  );
};

export default TopBar;
