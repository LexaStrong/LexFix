'use client';

import { useLanguage } from '@/context/LanguageContext';
import { IconGlobe } from '@/components/ui/Icons';

export default function LanguageToggle() {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg-secondary)', padding: '3px 6px', borderRadius: '100px' }}>
      <IconGlobe size={14} color="var(--primary-dark)" />
      <select
        value={lang}
        onChange={(e) => changeLanguage(e.target.value)}
        style={{
          fontSize: '11px',
          fontWeight: '700',
          background: 'transparent',
          color: 'var(--text-primary)',
          cursor: 'pointer'
        }}
      >
        <option value="en">EN</option>
        <option value="twi">Twi</option>
        <option value="pidgin">Pidgin</option>
      </select>
    </div>
  );
}
