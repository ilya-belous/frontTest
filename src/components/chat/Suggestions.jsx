import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { SUGGESTIONS } from '../../constants';

const Suggestions = () => {
  const { handleSuggestionClick } = useChat();

  const containerStyles = {
    display: 'flex',
    gap: 'var(--space-sm)',
    flexWrap: 'wrap',
    justifyContent: 'center',
    animation: 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both',
  };

  return (
    <div style={containerStyles}>
      {SUGGESTIONS.map(suggestion => (
        <SuggestionChip
          key={suggestion}
          text={suggestion}
          onClick={() => handleSuggestionClick(suggestion)}
        />
      ))}
    </div>
  );
};

const SuggestionChip = ({ text, onClick }) => {
  const chipStyles = {
    padding: 'var(--space-sm) var(--space-md)',
    borderRadius: 'var(--radius-full)',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-bg-secondary)',
    color: 'var(--color-text-secondary)',
    fontSize: 'var(--font-size-sm)',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    minHeight: `calc(36px * var(--scale))`,
    fontFamily: 'inherit',
  };

  const handleMouseEnter = e => {
    e.currentTarget.style.borderColor = 'var(--color-accent)';
    e.currentTarget.style.color = 'var(--color-accent)';
    e.currentTarget.style.transform = `translateY(calc(-2px * var(--scale)))`;
    e.currentTarget.style.boxShadow = `0 calc(4px * var(--scale)) calc(12px * var(--scale)) var(--color-shadow)`;
  };

  const handleMouseLeave = e => {
    e.currentTarget.style.borderColor = 'var(--color-border)';
    e.currentTarget.style.color = 'var(--color-text-secondary)';
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <button
      style={chipStyles}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      type="button"
    >
      {text}
    </button>
  );
};

export default Suggestions;
