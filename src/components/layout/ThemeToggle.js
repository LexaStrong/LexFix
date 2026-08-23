'use client';

import { useTheme } from '@/context/ThemeContext';
import { IconSun, IconMoon } from '@/components/ui/Icons';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-icon"
      style={{
        width: '32px',
        height: '32px',
        background: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        fontSize: '14px'
      }}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
    </button>
  );
}
