import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, CHAT_MODES, MODE_CONFIG } from '../constants';
import { escapeHtml } from '../utils/html';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [currentMode, setCurrentMode] = useState(CHAT_MODES.CHAT);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const messagesEndRef = useRef(null);

  // Load saved mode on mount
  useEffect(() => {
    const saved = storage.get(STORAGE_KEYS.CHAT_MODE, CHAT_MODES.CHAT);
    if (MODE_CONFIG[saved]) {
      setCurrentMode(saved);
    }
  }, []);

  // Save mode when changed
  useEffect(() => {
    storage.set(STORAGE_KEYS.CHAT_MODE, currentMode);

    // Dispatch custom event
    window.dispatchEvent(
      new CustomEvent('modechange', {
        detail: { mode: currentMode },
      })
    );
  }, [currentMode]);

  const setMode = useCallback(
    mode => {
      if (!MODE_CONFIG[mode] || mode === currentMode) return;
      setCurrentMode(mode);
      announceToScreenReader(`Switched to ${mode} mode`);
    },
    [currentMode]
  );

  const addMessage = useCallback((text, sender = 'user') => {
    const newMessage = {
      id: Date.now().toString(),
      text: escapeHtml(text),
      sender,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const simulateResponse = useCallback(
    userMessage => {
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);

        let response;
        const mode = currentMode;

        if (mode === CHAT_MODES.FLIGHTS) {
          response = `I'll help you find flights. Let me search for options${userMessage ? ' with your preferences: ' + userMessage : ''}.`;
        } else if (mode === CHAT_MODES.STAYS) {
          response = `Looking for accommodations${userMessage ? ' with: ' + userMessage : ''}. Here are some great options!`;
        } else if (mode === CHAT_MODES.EXPERIENCES) {
          response = `I found some amazing experiences${userMessage ? ' for: ' + userMessage : ''}!`;
        } else {
          const responses = [
            `That's a great question about "${userMessage}"! Let me help you plan your trip.`,
            `I'd love to help you with "${userMessage}". Here are some recommendations...`,
            `Thanks for asking about "${userMessage}". Let me find the best options for you.`,
            `"${userMessage}" sounds exciting! Here is what I found...`,
          ];
          response = responses[Math.floor(Math.random() * responses.length)];
        }

        addMessage(response, 'ai');
      }, 1500);
    },
    [currentMode, addMessage]
  );

  const sendMessage = useCallback(() => {
    const value = inputValue.trim();
    if (!value) return;

    setHasStarted(true);
    addMessage(value, 'user');
    setInputValue('');
    simulateResponse(value);
  }, [inputValue, addMessage, simulateResponse]);

  const handleSuggestionClick = useCallback(suggestion => {
    setInputValue(suggestion);
  }, []);

  const handleAttachment = useCallback(() => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*,.pdf,.doc,.docx';
    fileInput.style.display = 'none';

    fileInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (file) {
        setHasStarted(true);
        addMessage(`📎 Attached: ${file.name}`, 'user');
        simulateResponse(`I received your file "${file.name}". How can I help you with it?`);
      }
    });

    document.body.appendChild(fileInput);
    fileInput.click();
    document.body.removeChild(fileInput);
  }, [addMessage, simulateResponse]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setHasStarted(false);
    setIsTyping(false);
    setInputValue('');
  }, []);

  const value = {
    currentMode,
    modeConfig: MODE_CONFIG[currentMode],
    messages,
    isTyping,
    inputValue,
    setInputValue,
    hasStarted,
    setMode,
    sendMessage,
    handleSuggestionClick,
    handleAttachment,
    clearChat,
    messagesEndRef,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

function announceToScreenReader(message) {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);

  setTimeout(() => announcement.remove(), 1000);
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

export default ChatContext;
