import React, { useState } from 'react';
import { useSidebar } from '../../contexts/SidebarContext';
import { NAV_ITEMS } from '../../constants';
import Logo from './Logo';
import NavItem from './NavItem';
import UserProfile from './UserProfile';
import SidebarControls from './SidebarControls';
import SidebarTab from './SidebarTab';

const Sidebar = () => {
  const { sidebarState, isDocked, isExpanded, isMobile, isMobileOpen, togglePin, toggleCollapse } =
    useSidebar();

  const [activeItem, setActiveItem] = useState('home');

  const showExpandedContent = isExpanded;

  // DOCKED IN: Small floating rectangle (default)
  const dockedInStyles = {
    position: 'fixed',
    left: 'var(--space-md)',
    top: 'calc(var(--top-bar-height) + 144px)',
    bottom: 'auto',
    maxHeight: 'calc(100vh - var(--top-bar-height) - 160px)',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 'var(--z-sidebar)',
    transition: 'all var(--transition-slow)',
    width: isExpanded ? 'var(--sidebar-docked-width)' : 'var(--sidebar-collapsed)',
    boxShadow: '0 calc(2px * var(--scale)) calc(8px * var(--scale)) var(--color-shadow)',
    overflow: 'hidden',
  };

  // DOCKED OUT: Bigger, zoomed in, ~1 inch from left edge
  const dockedOutStyles = {
    position: 'fixed',
    left: '96px', // ~1 inch from left
    top: 'calc(var(--top-bar-height) + 80px)',
    bottom: 'auto',
    height: 'auto',
    maxHeight: 'calc(100vh - var(--top-bar-height) - 100px)',
    backgroundColor: 'var(--color-bg-secondary)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 'var(--z-sidebar)',
    transition: 'all var(--transition-slow)',
    width: isExpanded
      ? 'calc(var(--sidebar-docked-width) * 1.15)'
      : 'calc(var(--sidebar-collapsed) * 1.15)',
    boxShadow: '0 calc(4px * var(--scale)) calc(16px * var(--scale)) var(--color-shadow-elevated)',
    overflow: 'hidden',
    transform: 'scale(1.08)',
    transformOrigin: 'top left',
  };

  // MOBILE: Full overlay (only for mobile)
  const mobileStyles = {
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0,
    height: '100vh',
    backgroundColor: 'var(--color-bg-secondary)',
    borderRight: '1px solid var(--color-border)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 'var(--z-sidebar)',
    transition: 'transform var(--transition-slow)',
    width: 'var(--sidebar-width)',
    transform: isMobileOpen ? 'translateX(0)' : 'translateX(-100%)',
    boxShadow: isMobileOpen
      ? 'calc(4px * var(--scale)) 0 calc(24px * var(--scale)) var(--color-shadow-elevated)'
      : 'none',
  };

  // Pick the right styles
  let sidebarStyles;
  if (isMobile) {
    sidebarStyles = mobileStyles;
  } else if (isDocked) {
    sidebarStyles = dockedInStyles;
  } else {
    sidebarStyles = dockedOutStyles;
  }

  const headerStyles = {
    height: isDocked ? 'var(--top-bar-height)' : 'calc(var(--top-bar-height) * 1.1)',
    padding: isDocked ? '0 var(--space-md)' : '0 calc(var(--space-md) * 1.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid var(--color-border)',
    flexShrink: 0,
  };

  const navStyles = {
    flex: 1,
    padding: isDocked ? 'var(--space-sm)' : 'calc(var(--space-sm) * 1.3)',
    overflowY: 'auto',
    overflowX: 'hidden',
    listStyle: 'none',
  };

  const footerStyles = {
    padding: isDocked ? 'var(--space-md)' : 'calc(var(--space-md) * 1.2)',
    borderTop: '1px solid var(--color-border)',
    flexShrink: 0,
  };

  return (
    <aside
      style={sidebarStyles}
      data-state={sidebarState}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Collapse/Expand Tab */}
      <SidebarTab
        isExpanded={isExpanded}
        onClick={toggleCollapse}
        isDocked={true}
        isUndocked={!isDocked}
      />

      <header style={headerStyles}>
        <Logo isExpanded={showExpandedContent} isUndocked={!isDocked} />
        <SidebarControls isDocked={isDocked} onPinToggle={togglePin} isVisible={true} />
      </header>

      <nav style={navStyles} aria-label="Main navigation">
        <ul style={{ listStyle: 'none' }} role="menubar">
          {NAV_ITEMS.map(item => (
            <NavItem
              key={item.id}
              item={item}
              isActive={activeItem === item.id}
              isExpanded={showExpandedContent}
              isUndocked={!isDocked}
              onClick={() => setActiveItem(item.id)}
            />
          ))}
        </ul>
      </nav>

      <footer style={footerStyles}>
        <UserProfile isExpanded={showExpandedContent} isUndocked={!isDocked} />
      </footer>
    </aside>
  );
};

export default Sidebar;
