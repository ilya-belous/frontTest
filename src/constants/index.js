/**
 * Application Constants
 */

// Storage Keys
export const STORAGE_KEYS = {
  SIDEBAR_STATE: 'sidebar-state',
  THEME_PREFERENCE: 'theme-preference',
  CHAT_MODE: 'chat-mode',
};

// Chat Modes
export const CHAT_MODES = {
  CHAT: 'chat',
  FLIGHTS: 'flights',
  STAYS: 'stays',
  EXPERIENCES: 'experiences',
};

// Mode Configuration
export const MODE_CONFIG = {
  [CHAT_MODES.CHAT]: {
    label: 'Ask anything',
    placeholder: 'Message Travelle...',
    color: '#0066ff',
    icon: 'chat',
  },
  [CHAT_MODES.FLIGHTS]: {
    label: 'Flight Search',
    placeholder: "Add preferences (e.g., 'Direct flights only', 'Business class')...",
    color: '#f59e0b',
    icon: 'flights',
  },
  [CHAT_MODES.STAYS]: {
    label: 'Accommodation',
    placeholder: 'Describe your ideal accommodation...',
    color: '#10b981',
    icon: 'stays',
  },
  [CHAT_MODES.EXPERIENCES]: {
    label: 'Activities',
    placeholder: 'What kind of activities are you looking for?',
    color: '#8b5cf6',
    icon: 'experiences',
  },
};

// Navigation Items
export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home', href: '#home' },
  { id: 'explore', label: 'Explore', icon: 'explore', href: '#explore' },
  { id: 'saved', label: 'Saved', icon: 'saved', href: '#saved' },
  { id: 'messages', label: 'Messages', icon: 'messages', href: '#messages', badge: 3 },
  { id: 'settings', label: 'Settings', icon: 'settings', href: '#settings' },
];

// Suggestion Chips
export const SUGGESTIONS = [
  'Weekend getaway to Kyoto',
  'Best beaches in Thailand',
  'Hidden gems in Paris',
  'Budget trip to Lisbon',
];

// Sidebar States
export const SIDEBAR_STATES = {
  DOCKED_EXPANDED: 'docked-expanded',
  DOCKED_COLLAPSED: 'docked-collapsed',
  UNDOCKED_EXPANDED: 'undocked-expanded',
  UNDOCKED_COLLAPSED: 'undocked-collapsed',
};

// Breakpoints
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1400,
};
