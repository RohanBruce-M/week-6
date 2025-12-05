import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import gsap from 'gsap';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('jobtrackr_theme');
    return (saved as Theme) || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Smooth color transition using CSS variables
    root.style.transition = 'background-color 0.4s ease, color 0.4s ease';
    
    // Apply theme class
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('jobtrackr_theme', theme);

    // Animate main content with a subtle scale effect
    gsap.fromTo(
      '#root',
      { scale: 0.98, opacity: 0.9 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }
    );

    // Cleanup transition
    const timeout = setTimeout(() => {
      root.style.transition = '';
    }, 500);

    return () => clearTimeout(timeout);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
