import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import WelcomeSection from './WelcomeSection';
import ChatInput from './ChatInput';
import MessageList from './MessageList';

const ChatInterface = ({ showChatBar = true }) => {
  const { hasStarted } = useChat();

  return (
    <section
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Welcome section - centered, stays in place (always visible) */}
      {!hasStarted && (
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            maxWidth: '600px',
            padding: '0 var(--space-lg)',
            zIndex: 1,
          }}
        >
          <WelcomeSection />
        </div>
      )}

      {/* Message container - grows upward from bottom */}
      {hasStarted && (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end', // Messages stack from bottom
            alignItems: 'center',
            padding: 'var(--space-lg)',
            paddingBottom: showChatBar ? 'calc(var(--space-lg) + 220px)' : 'var(--space-lg)', // Space for docked input only if visible
            overflowY: 'auto',
          }}
        >
          <div style={{ width: '100%', maxWidth: '600px' }}>
            <MessageList />
          </div>
        </div>
      )}

      {/* Spacer when no chat started */}
      {!hasStarted && <div style={{ flex: 1 }} />}

      {/* Docked Chat Input at bottom - only shown when showChatBar is true */}
      {showChatBar && (
        <div
          style={{
            position: 'fixed',
            bottom: 'var(--space-lg)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '600px',
            padding: '0 var(--space-lg)',
            zIndex: 100,
          }}
        >
          <ChatInput />
        </div>
      )}
    </section>
  );
};

export default ChatInterface;
