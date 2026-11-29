'use client';

import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

// Light is the default. The choice is stored per browser.
export const THEME_KEY = 'domai-theme';

const ThemeContext = createContext({ theme: 'light', changeTheme: () => {}, toggleTheme: () => {} });

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  // The inline script in layout.js already set data-theme before paint; read it back.
  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  }, []);

  const changeTheme = useCallback((next) => {
    const t = next === 'dark' ? 'dark' : 'light';
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* storage blocked */ }
  }, []);

  const toggleTheme = useCallback(() => changeTheme(theme === 'dark' ? 'light' : 'dark'), [theme, changeTheme]);

  return (
    <ThemeContext.Provider value={{ theme, changeTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
