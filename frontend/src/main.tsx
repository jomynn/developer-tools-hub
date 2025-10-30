import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { applyDarkMode, getInitialDarkMode } from './utils/darkMode';

// Apply initial dark mode
applyDarkMode(getInitialDarkMode());

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
