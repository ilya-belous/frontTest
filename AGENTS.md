# Travelle - Travel Assistant (React Refactor)

## Project Overview

Travelle is a modern, AI-powered travel planning assistant built with React. This is a refactored version of the original
single-file application, transformed into a scalable, component-based architecture with clean separation of concerns.

**Key Characteristics:**

- **Architecture**: Component-based React with Context API for state management
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: CSS Custom Properties with scale-aware design system
- **No External UI Libraries**: Pure CSS-in-JS for maximum control

---

## Project Structure

```text
/home/steady/Desktop/Sidebar/
├── public/                     # Static assets
├── src/
│   ├── components/             # React components
│   │   ├── common/            # Shared UI components
│   │   │   ├── Button.jsx     # Reusable button component
│   │   │   ├── Icons.jsx      # SVG icon library
│   │   │   └── index.js       # Common exports
│   │   ├── sidebar/           # Sidebar feature
│   │   │   ├── index.jsx      # Main Sidebar component
│   │   │   ├── Logo.jsx       # App logo
│   │   │   ├── NavItem.jsx    # Navigation item
│   │   │   ├── UserProfile.jsx # User profile section
│   │   │   └── SidebarControls.jsx # Pin/collapse controls
│   │   ├── chat/              # Chat interface feature
│   │   │   ├── index.jsx      # Main ChatInterface
│   │   │   ├── WelcomeSection.jsx
│   │   │   ├── ModeSelector.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── DynamicFields.jsx
│   │   │   ├── Suggestions.jsx
│   │   │   └── MessageList.jsx
│   │   ├── TopBar.jsx         # Top navigation bar
│   │   └── Backdrop.jsx       # Sidebar overlay
│   ├── contexts/              # React Context providers
│   │   ├── ThemeContext.jsx   # Dark/light theme state
│   │   ├── SidebarContext.jsx # Sidebar state management
│   │   ├── ChatContext.jsx    # Chat state & messaging
│   │   └── index.js           # Context exports
│   ├── hooks/                 # Custom React hooks (extensible)
│   ├── utils/                 # Utility functions
│   │   ├── storage.js         # LocalStorage wrapper
│   │   └── html.js            # HTML escaping & helpers
│   ├── constants/             # Application constants
│   │   └── index.js           # Modes, keys, config
│   ├── styles/                # Global styles
│   │   ├── design-system.css  # CSS custom properties
│   │   └── global.css         # Global styles & reset
│   ├── App.jsx                # Root application component
│   └── main.jsx               # Application entry point
├── index.html                 # HTML entry
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
└── eslint.config.js           # ESLint configuration
```

---

## Architecture Principles

### 1. Feature-Based Organization

Components are organized by feature (sidebar, chat) rather than type, making the codebase easier to navigate and scale.

### 2. Context API for State Management

Three primary contexts manage application state:

| Context          | Responsibility                               | Persistence                |
| ---------------- | -------------------------------------------- | -------------------------- |
| `ThemeContext`   | Dark/light mode, system preference detection | `localStorage`             |
| `SidebarContext` | Docked/undocked, expanded/collapsed states   | `localStorage`             |
| `ChatContext`    | Current mode, messages, input state          | `localStorage` (mode only) |

### 3. 67% Scale Design System

All dimensions are scaled by a factor of 1.49 (1/0.67):

```css
:root {
  --scale: 1.49;
  --space-md: calc(16px * var(--scale)); /* ~24px */
  --font-size-md: calc(16px * var(--scale)); /* ~24px */
}
```

This creates a "bigger" UI that looks natural when viewed at 100% zoom on high-DPI displays or when the user wants a more
spacious interface.

---

## Component Reference

### Common Components

#### Button

```jsx
<Button
  variant="default" | "icon" | "subtle" | "primary" | "send"
  size="md"
  icon={IconComponent}
  onClick={handler}
>
  Label
</Button>
```

#### Icons

All icons accept `size` and `className` props:

```jsx
<HomeIcon size={20} />
<ThemeIcon size={24} />
```

### Sidebar Components

#### Sidebar (Main)

Manages four states via `data-state` attribute:

- `docked-expanded` (default)
- `docked-collapsed`
- `undocked-expanded`
- `undocked-collapsed`

Props: None (uses `useSidebar()` context)

### Chat Components

#### ChatInput

Multi-mode input with dynamic fields:

```jsx
<ChatInput />
```

#### ModeSelector

Tab-like mode switching:

- `chat`
- `flights`
- `stays`
- `experiences`

---

## Development Guidelines

### Adding a New Feature

1. **Create context** (if shared state needed):

   ```bash
   touch src/contexts/NewFeatureContext.jsx
   ```

2. **Create components** in `src/components/featureName/`:

   ```bash
   mkdir src/components/featureName
   touch src/components/featureName/index.jsx
   ```

3. **Add to App.jsx**:

   ```jsx
   <NewFeatureProvider>
     <NewFeatureComponent />
   </NewFeatureProvider>
   ```

### Styling Guidelines

1. **Use CSS Custom Properties**:

   ```jsx
   <div style={{ padding: 'var(--space-md)' }} />
   ```

2. **Respect the scale**:

   ```jsx
   // Good
   height: 'calc(44px * var(--scale))';

   // Avoid
   height: '44px';
   ```

3. **Hover states** use inline event handlers:

   ```jsx
   onMouseEnter={(e) => {
     e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
   }}
   ```

---

## Keyboard Shortcuts

| Shortcut        | Action                                                     |
| --------------- | ---------------------------------------------------------- |
| `Ctrl/Cmd + B`  | Toggle sidebar (collapse if docked, pin/unpin if undocked) |
| `Escape`        | Close undocked/mobile sidebar                              |
| `Enter`         | Send message                                               |
| `Shift + Enter` | New line in textarea                                       |

---

## LocalStorage Keys

| Key                | Data                       | Managed By       |
| ------------------ | -------------------------- | ---------------- |
| `sidebar-state`    | `{ isDocked, isExpanded }` | `SidebarContext` |
| `theme-preference` | `"dark" \| "light"`        | `ThemeContext`   |
| `chat-mode`        | Mode string                | `ChatContext`    |

---

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## Browser Support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- CSS Custom Properties required
- ES6+ JavaScript required
- React 19+ features

---

## Future Enhancement Areas

The architecture supports:

1. **API Integration**: Replace `simulateResponse` in `ChatContext` with real API calls
2. **Routing**: Add React Router for navigation items
3. **State Persistence**: Extend LocalStorage to persist chat history
4. **Internationalization**: Extract text content to i18n files
5. **Testing**: Add Jest/Vitest + React Testing Library
6. **TypeScript**: Migrate from JSX to TSX for type safety

---

## Performance Notes

1. **CSS-in-JS**: Uses inline styles with CSS variables (no runtime CSS generation)
2. **Context Splitting**: Separate contexts prevent unnecessary re-renders
3. **Lazy Loading**: Components can be code-split using React.lazy()
4. **Vite Optimizations**: Tree-shaking, module preloading, CSS extraction

---

## Debugging

Access context values in React DevTools:

- `ThemeContext` → `{ isDark, theme, toggle, setTheme }`
- `SidebarContext` → `{ isDocked, isExpanded, sidebarState, ... }`
- `ChatContext` → `{ currentMode, messages, isTyping, ... }`
