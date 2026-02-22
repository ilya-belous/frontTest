import React from 'react';
import { PinIcon, PinOffIcon } from '../common/Icons';
import Button from '../common/Button';

const SidebarControls = ({ isDocked, isVisible, onPinToggle }) => {
  if (!isVisible) return null;

  const controlsStyles = {
    display: 'flex',
    gap: 'var(--space-xs)',
    transition: 'opacity var(--transition-fast)',
  };

  return (
    <div style={controlsStyles}>
      {/* Only show pin button now - collapse is handled by the side tab */}
      <Button
        variant="icon"
        icon={isDocked ? PinIcon : PinOffIcon}
        onClick={onPinToggle}
        title={isDocked ? 'Unpin sidebar' : 'Pin sidebar'}
        aria-label={isDocked ? 'Unpin sidebar' : 'Pin sidebar'}
      />
    </div>
  );
};

export default SidebarControls;
