import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { ChatProvider } from './contexts/ChatContext';
import Sidebar from './components/sidebar';
import TopBar from './components/TopBar';
import ChatInterface from './components/chat';
import Backdrop from './components/Backdrop';
import DevToggles from './components/DevToggles';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <AppContent />
      </SidebarProvider>
    </ThemeProvider>
  );
}

// Inner component to access sidebar context
function AppContent() {
  const [toggles, setToggles] = useState({
    topBar: true,
    sidebar: true,
    chatbar: true,
  });

  const handleToggle = name => {
    setToggles(prev => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const appStyles = {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    position: 'relative',
  };

  // Main content - completely independent, no margin changes
  const mainStyles = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <ChatProvider>
      <div style={appStyles}>
        <Backdrop />
        {toggles.sidebar && <Sidebar />}
        <main style={mainStyles}>
          {toggles.topBar && <TopBar />}
          <ChatInterface showChatBar={toggles.chatbar} />
        </main>
        <DevToggles toggles={toggles} onToggle={handleToggle} />
      </div>
    </ChatProvider>
  );
}

export default App;
