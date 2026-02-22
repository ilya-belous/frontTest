import React, { useEffect, useRef } from 'react';
import { useChat } from '../../contexts/ChatContext';

const MessageList = () => {
  const { messages, isTyping } = useChat();
  const bottomRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
        width: '100%',
      }}
    >
      {messages.map(message => (
        <Message key={message.id} message={message} />
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
};

const Message = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-md)',
        flexDirection: isUser ? 'row-reverse' : 'row',
      }}
    >
      <div
        style={{
          width: 'calc(32px * var(--scale))',
          height: 'calc(32px * var(--scale))',
          borderRadius: 'var(--radius-full)',
          background: isUser
            ? 'linear-gradient(135deg, var(--color-accent), #8b5cf6)'
            : 'linear-gradient(135deg, #0066ff, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-text-inverse)',
          fontSize: 'var(--font-size-xs)',
          fontWeight: 'var(--font-weight-semibold)',
          flexShrink: 0,
        }}
      >
        {isUser ? 'AC' : 'AI'}
      </div>
      <div
        style={{
          maxWidth: '70%',
          padding: 'var(--space-md)',
          borderRadius: 'var(--radius-lg)',
          fontSize: 'var(--font-size-md)',
          lineHeight: 'var(--line-height-relaxed)',
          backgroundColor: isUser ? 'var(--color-accent)' : 'var(--color-bg-secondary)',
          color: isUser ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
          border: isUser ? 'none' : '1px solid var(--color-border)',
        }}
      >
        <span dangerouslySetInnerHTML={{ __html: message.text }} />
      </div>
    </div>
  );
};

const TypingIndicator = () => (
  <div
    style={{
      display: 'flex',
      gap: 'var(--space-md)',
    }}
  >
    <div
      style={{
        width: 'calc(32px * var(--scale))',
        height: 'calc(32px * var(--scale))',
        borderRadius: 'var(--radius-full)',
        background: 'linear-gradient(135deg, #0066ff, #8b5cf6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-text-inverse)',
        fontSize: 'var(--font-size-xs)',
        fontWeight: 'var(--font-weight-semibold)',
        flexShrink: 0,
      }}
    >
      AI
    </div>
    <div
      style={{
        maxWidth: '70%',
        padding: 'var(--space-md)',
        borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-md)',
        lineHeight: 'var(--line-height-relaxed)',
        backgroundColor: 'var(--color-bg-secondary)',
        color: 'var(--color-text-tertiary)',
        fontStyle: 'italic',
        border: '1px solid var(--color-border)',
      }}
    >
      Thinking...
    </div>
  </div>
);

export default MessageList;
