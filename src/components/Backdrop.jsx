import React from 'react';
import { useSidebar } from '../contexts/SidebarContext';

const Backdrop = () => {
  const { isMobile, isMobileOpen, closeSidebar } = useSidebar();

  // Only show backdrop for mobile sidebar
  const isVisible = isMobile && isMobileOpen;

  const backdropStyles = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'var(--color-backdrop)',
    opacity: isVisible ? 1 : 0,
    visibility: isVisible ? 'visible' : 'hidden',
    transition: 'opacity var(--transition-base), visibility var(--transition-base)',
    zIndex: 'var(--z-backdrop)',
  };

  return <div style={backdropStyles} aria-hidden="true" onClick={closeSidebar} />;
};

export default Backdrop;
