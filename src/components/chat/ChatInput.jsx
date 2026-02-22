import React, { useRef } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { CHAT_MODES, MODE_CONFIG, SUGGESTIONS } from '../../constants';
import { getIcon, AttachmentIcon, SendIcon } from '../common/Icons';
import DynamicFields from './DynamicFields';

const ChatInput = () => {
  const {
    currentMode,
    inputValue,
    setInputValue,
    sendMessage,
    handleAttachment,
    handleSuggestionClick,
    hasStarted,
    setMode,
  } = useChat();

  const textareaRef = useRef(null);

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage();
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = e => {
    setInputValue(e.target.value);
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const handleSuggestion = text => {
    handleSuggestionClick(text);
    textareaRef.current?.focus();
  };

  const modeColor = MODE_CONFIG[currentMode].color;

  return (
    <div
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        border: `1px solid ${modeColor}`,
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-md)',
      }}
    >
      {/* Row 1: Mode buttons */}
      <div
        style={{
          display: 'flex',
          gap: '4px',
          backgroundColor: 'var(--color-bg-tertiary)',
          borderRadius: 'var(--radius-md)',
          padding: '4px',
          marginBottom: 'var(--space-sm)',
        }}
      >
        {Object.values(CHAT_MODES).map(mode => {
          const config = MODE_CONFIG[mode];
          const Icon = getIcon(config.icon);
          const isActive = currentMode === mode;
          return (
            <button
              key={mode}
              onClick={() => setMode(mode)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                backgroundColor: isActive ? config.color : 'transparent',
                color: isActive ? 'white' : 'var(--color-text-secondary)',
                fontSize: 'var(--font-size-xs)',
                cursor: 'pointer',
              }}
            >
              <Icon size={14} />
              <span>{mode.charAt(0).toUpperCase() + mode.slice(1)}</span>
            </button>
          );
        })}
      </div>

      {/* Row 2: Dynamic fields for non-chat modes */}
      <DynamicFields />

      {/* Row 3: Text input with attach on left, send on right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 'var(--space-sm)',
        }}
      >
        {/* Attach button - LEFT */}
        <button
          onClick={handleAttachment}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <AttachmentIcon size={20} />
        </button>

        {/* Text input - MIDDLE */}
        <textarea
          ref={textareaRef}
          value={inputValue}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={currentMode === CHAT_MODES.CHAT ? 'Message Travelle...' : 'Add details...'}
          rows={1}
          style={{
            flex: 1,
            backgroundColor: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            fontSize: 'var(--font-size-md)',
            color: 'var(--color-text-primary)',
            resize: 'none',
            minHeight: '24px',
            maxHeight: '200px',
            fontFamily: 'inherit',
            padding: '10px 14px',
          }}
        />

        {/* Send button - RIGHT */}
        <button
          onClick={handleSend}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            backgroundColor: 'var(--color-accent)',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <SendIcon size={20} />
        </button>
      </div>

      {/* Row 4: Suggestions BELOW text input */}
      {!hasStarted && currentMode === CHAT_MODES.CHAT && (
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-sm)',
            flexWrap: 'wrap',
            paddingTop: 'var(--space-sm)',
            marginTop: 'var(--space-sm)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          {SUGGESTIONS.map(text => (
            <button
              key={text}
              onClick={() => handleSuggestion(text)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-bg-primary)',
                color: 'var(--color-text-secondary)',
                fontSize: 'var(--font-size-xs)',
                cursor: 'pointer',
              }}
            >
              {text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatInput;
