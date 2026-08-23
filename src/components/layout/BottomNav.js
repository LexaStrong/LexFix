'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { IconWrench, IconMessageSquare, IconFileText } from '@/components/ui/Icons';

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: '/home', label: t.tabs?.home || 'Home', icon: '🏠' },
    { href: '/categories', label: t.tabs?.services || 'Services', icon: '🔧' },
    { href: '/quote', label: 'Quotes', icon: '📝' },
    { href: '/messages', label: t.tabs?.chat || 'Chat', icon: '💬' },
    { href: '/profile', label: t.tabs?.profile || 'Profile', icon: '👤' },
  ];

  return (
    <nav className="bottom-nav" id="bottom-navigation">
      {navItems.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/home' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            id={`nav-${item.label.toLowerCase()}`}
          >
            <span className="bottom-nav-icon">
              {item.icon}
            </span>
            <span className="bottom-nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
