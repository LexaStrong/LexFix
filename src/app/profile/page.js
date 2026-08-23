'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { IconShieldCheck, IconHeart, IconRepeat, IconAward, IconGlobe, IconSun, IconMoon } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

export default function ProfilePage() {
  const router = useRouter();
  const { user } = useApp();
  const { lang, changeLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { addToast } = useToast();

  const handleLogout = () => {
    addToast({ title: 'Logged Out', message: 'You have safely signed out.', type: 'info' });
    router.push('/auth/signin');
  };

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <div style={{ width: '40px' }}></div>
        <h1 className="page-header-title">My Account</h1>
        <button
          onClick={toggleTheme}
          className="btn btn-icon"
          style={{ width: '36px', height: '36px', background: 'var(--bg-secondary)', fontSize: '14px' }}
        >
          {isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
        </button>
      </div>

      {/* User Card */}
      <div className="profile-header">
        <div className="profile-avatar" style={{ position: 'relative' }}>
          👤
          <span style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            background: 'var(--primary)',
            color: 'white',
            borderRadius: '50%',
            padding: '4px',
            fontSize: '12px'
          }}>
            🇬🇭
          </span>
        </div>
        <h2 className="profile-name">{user?.name || 'Ama Mensah'}</h2>
        <p className="profile-contact">{user?.phone || '+233 24 123 4567'}</p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          background: 'var(--primary-light)',
          color: 'var(--primary-dark)',
          padding: '4px 12px',
          borderRadius: '100px',
          fontSize: '12px',
          fontWeight: '700',
          marginTop: '6px'
        }}>
          <IconShieldCheck size={14} /> Verified Ghana Resident
        </div>
      </div>

      {/* Quick Access Menu */}
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Link href="/favorites" className="card" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px' }}>
          <span style={{ fontSize: '22px' }}>⭐</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '700', fontSize: '14px' }}>Saved Favorite Artisans</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Quick 1-tap rebooking of trusted pros</div>
          </div>
          <span>›</span>
        </Link>

        <Link href="/subscriptions" className="card" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px' }}>
          <span style={{ fontSize: '22px' }}>🛡️</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '700', fontSize: '14px' }}>LexFix Care Subscriptions</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>AC, Generator, Solar routine maintenance</div>
          </div>
          <span>›</span>
        </Link>

        <Link href="/referral" className="card" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px' }}>
          <span style={{ fontSize: '22px' }}>🎁</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '700', fontSize: '14px' }}>Refer Friends & Earn GHS 15</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Your code: AMA-LEX-24</div>
          </div>
          <span>›</span>
        </Link>

        <Link href="/admin" className="card" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', background: 'var(--primary-lighter)', border: '1px solid var(--primary)' }}>
          <span style={{ fontSize: '22px' }}>🏢</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '700', fontSize: '14px' }}>LexFix Operations HQ Portal</div>
            <div style={{ fontSize: '12px', color: 'var(--primary-dark)' }}>Live dispatches, artisan vettings & revenue</div>
          </div>
          <span>›</span>
        </Link>

        {/* Language Selection Card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontSize: '22px' }}>🌐</span>
            <div>
              <div style={{ fontWeight: '700', fontSize: '14px' }}>App Language</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>English, Asante Twi, Pidgin</div>
            </div>
          </div>
          <select
            value={lang}
            onChange={(e) => changeLanguage(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              background: 'var(--bg-secondary)',
              fontSize: '13px',
              fontWeight: '700',
              color: 'var(--text-primary)'
            }}
          >
            <option value="en">English</option>
            <option value="twi">Asante Twi</option>
            <option value="pidgin">Ghana Pidgin</option>
          </select>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="card"
          style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', color: 'var(--emergency)', marginTop: '8px' }}
        >
          <span style={{ fontSize: '22px' }}>🚪</span>
          <span style={{ fontWeight: '700', fontSize: '14px' }}>Log Out</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
