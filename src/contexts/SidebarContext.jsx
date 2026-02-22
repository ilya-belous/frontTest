import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, SIDEBAR_STATES, BREAKPOINTS } from '../constants';

const SidebarContext = createContext(null);

const DEFAULT_STATE = {
  isDocked: true, // true = docked in (small), false = docked out (bigger, 1 inch from left)
  isExpanded: true,
};

export function SidebarProvider({ children }) {
  const [state, setState] = useState(DEFAULT_STATE);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isInitialized = useRef(false);

  // Load saved state on mount
  useEffect(() => {
    const saved = storage.get(STORAGE_KEYS.SIDEBAR_STATE, DEFAULT_STATE);
    setState(prev => ({
      ...prev,
      ...saved,
    }));
    isInitialized.current = true;
  }, []);

  // Handle window resize
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= BREAKPOINTS.MOBILE;
      setIsMobile(mobile);

      if (mobile) {
        setIsMobileOpen(false);
      }
    };

    checkMobile();

    const handleResize = () => {
      checkMobile();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save state to localStorage
  useEffect(() => {
    if (isInitialized.current) {
      storage.set(STORAGE_KEYS.SIDEBAR_STATE, state);
    }
  }, [state]);

  // Toggle between docked in (true) and docked out (false)
  const togglePin = useCallback(() => {
    setState(prev => ({
      ...prev,
      isDocked: !prev.isDocked,
    }));
  }, []);

  // Toggle collapse/expand
  const toggleCollapse = useCallback(() => {
    setState(prev => ({
      ...prev,
      isExpanded: !prev.isExpanded,
    }));
  }, []);

  // Toggle mobile sidebar
  const toggleMobile = useCallback(() => {
    setIsMobileOpen(prev => !prev);
  }, []);

  // Close sidebar (mobile only)
  const closeSidebar = useCallback(() => {
    if (isMobile) {
      setIsMobileOpen(false);
    }
  }, [isMobile]);

  // Keyboard shortcuts - must be after callback definitions
  useEffect(() => {
    const handleKeydown = e => {
      // Cmd/Ctrl + B to toggle dock in/out
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        togglePin();
      }

      // Escape to close mobile sidebar
      if (e.key === 'Escape' && isMobile) {
        closeSidebar();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [isMobile, closeSidebar, togglePin]);

  const setSidebarState = useCallback(newState => {
    setState(prev => ({ ...prev, ...newState }));
  }, []);

  // Compute current sidebar state string
  const sidebarState = (() => {
    const { isDocked, isExpanded } = state;
    if (isDocked) {
      return isExpanded ? SIDEBAR_STATES.DOCKED_EXPANDED : SIDEBAR_STATES.DOCKED_COLLAPSED;
    }
    return isExpanded ? SIDEBAR_STATES.UNDOCKED_EXPANDED : SIDEBAR_STATES.UNDOCKED_COLLAPSED;
  })();

  const value = {
    ...state,
    sidebarState,
    isMobile,
    isMobileOpen,
    togglePin,
    toggleCollapse,
    toggleMobile,
    closeSidebar,
    setSidebarState,
  };

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}

export default SidebarContext;
