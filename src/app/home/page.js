'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import LanguageToggle from '@/components/layout/LanguageToggle';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { categories } from '@/data/categories';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { IconSearch, IconSliders, IconShieldCheck, IconHeart, IconRepeat, IconBell, IconStar } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

const filterChips = ['All', 'Electricians', 'Plumbers', 'AC Repair', 'Carpenters', 'Solar'];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const router = useRouter();
  const { bookings, selectedLocation, favorites, toggleFavorite } = useApp();
  const { t } = useLanguage();
  const { addToast } = useToast();

  const recentBookings = bookings.slice(0, 2);

  const notifications = [
    { id: 1, title: '⚡ Rapid Emergency Team Online', text: 'Accra dispatch units are active in East Legon, Osu & Spintex.', time: '2m ago' },
    { id: 2, title: '🎁 Referral Bonus Available', text: 'Share your code AMA-FIX-GH & earn GHS 15 on every repair.', time: '1h ago' }
  ];

  return (
    <div className="page">
      {/* Top Bar Header */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div className="location-selector" onClick={() => addToast({ title: 'Location Set', message: 'Current location: ' + selectedLocation, type: 'info' })}>
            <span className="location-icon">📍</span>
            <div>
              <div className="location-text">{t.yourLocation}</div>
              <div className="location-value">
                {selectedLocation}
                <span className="location-dropdown">▾</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LanguageToggle />
            <ThemeToggle />
            <button
              className="btn btn-icon"
              style={{ background: 'var(--bg-secondary)', fontSize: '16px', position: 'relative', width: '36px', height: '36px' }}
              onClick={() => setShowNotifications(!showNotifications)}
              id="notifications-btn"
            >
              <IconBell size={18} />
              <span className="notification-dot" />
            </button>
          </div>
        </div>

        {/* Notifications Drawer */}
        {showNotifications && (
          <div className="card animate-fade-in" style={{ marginBottom: '16px', padding: '14px', border: '1.5px solid var(--primary)', background: 'var(--primary-lighter)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: '700', fontSize: '13px' }}>🔔 Accra Live Updates</span>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowNotifications(false)} style={{ padding: '0', fontSize: '12px' }}>✕</button>
            </div>
            {notifications.map(n => (
              <div key={n.id} style={{ fontSize: '12px', borderBottom: '1px solid var(--border)', paddingBottom: '6px', marginBottom: '6px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{n.title}</strong>
                <p style={{ color: 'var(--text-secondary)', margin: '2px 0' }}>{n.text}</p>
                <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{n.time}</span>
              </div>
            ))}
          </div>
        )}

        {/* Search Bar */}
        <div className="search-bar" id="home-search">
          <span className="search-bar-icon"><IconSearch size={18} /></span>
          <input
            type="text"
            placeholder={t.searchPlaceholder || "What service do you need in Ghana?"}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-bar-filter" id="search-filter-btn">
            <IconSliders size={16} color="white" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="chip-row" style={{ marginTop: '12px' }}>
          {filterChips.map((chip) => (
            <button
              key={chip}
              className={`chip ${activeFilter === chip ? 'active' : ''}`}
              onClick={() => setActiveFilter(chip)}
            >
              {chip === 'All' && '● '}
              {chip === 'Electricians' && '⚡ '}
              {chip === 'Plumbers' && '🚰 '}
              {chip === 'AC Repair' && '❄️ '}
              {chip === 'Carpenters' && '🪚 '}
              {chip === 'Solar' && '☀️ '}
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div className="page-content" style={{ paddingTop: '16px' }}>
        {/* Hero Banner */}
        <div className="hero-banner" style={{ marginBottom: '20px' }}>
          <span className="hero-banner-label">{t.popular || 'Popular'}</span>
          <h2 className="hero-banner-title">{t.hireBannerTitle || 'Hire a Service Man'}</h2>
          <p className="hero-banner-subtitle">
            {t.hireBannerSubtitle || 'Need help with wiring, repairs or installations in Accra?'}
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link href="/categories" className="hero-banner-cta" id="hero-book-now">
              {t.bookNow || 'Book Now'} →
            </Link>
            <Link
              href="/quote"
              style={{
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(8px)',
                color: 'white',
                padding: '10px 16px',
                borderRadius: '100px',
                fontSize: '12px',
                fontWeight: '700',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              📝 Free Quote
            </Link>
          </div>
          <div className="hero-banner-image">
            <div style={{ fontSize: '110px', opacity: '0.35', position: 'absolute', right: '0', bottom: '-20px' }}>🇬🇭</div>
          </div>
        </div>

        {/* Emergency Banner */}
        <Link href="/emergency" style={{ display: 'block', marginBottom: '20px' }}>
          <div className="emergency-banner" id="emergency-btn">
            <div className="emergency-banner-header">
              <span className="emergency-banner-icon">🚨</span>
              <span className="emergency-banner-title">{t.emergencyTitle || 'Emergency Repair'} (24/7)</span>
            </div>
            <p className="emergency-banner-subtitle">
              {t.emergencySubtitle || 'Burst pipe? Power failure? Rapid dispatch in 20 mins across Accra'}
            </p>
            <span className="emergency-banner-arrow">→</span>
          </div>
        </Link>

        {/* Quick Shortcut Row (Favorites, Care, Referral, Admin) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '24px' }}>
          <Link href="/favorites" className="card" style={{ padding: '12px 6px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '20px' }}>⭐</span>
            <span style={{ fontSize: '11px', fontWeight: '700' }}>Favorites</span>
          </Link>

          <Link href="/quote" className="card" style={{ padding: '12px 6px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '20px' }}>📸</span>
            <span style={{ fontSize: '11px', fontWeight: '700' }}>Snap Quote</span>
          </Link>

          <Link href="/subscriptions" className="card" style={{ padding: '12px 6px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '20px' }}>🛡️</span>
            <span style={{ fontSize: '11px', fontWeight: '700' }}>FixAm Care</span>
          </Link>

          <Link href="/referral" className="card" style={{ padding: '12px 6px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '20px' }}>🎁</span>
            <span style={{ fontSize: '11px', fontWeight: '700' }}>Earn GHS 15</span>
          </Link>
        </div>

        {/* Popular Services */}
        <div style={{ marginBottom: '24px' }}>
          <div className="section-header">
            <h3 className="section-title">{t.popularServices || 'Popular Services'}</h3>
            <Link href="/categories" className="section-action">{t.seeAll || 'See All'}</Link>
          </div>
          <div className="popular-grid stagger-children">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/services/${cat.id}`}
                className="popular-item animate-fade-in-up"
              >
                <div
                  className="popular-item-icon"
                  style={{ background: `${cat.color}15` }}
                >
                  {cat.emoji}
                </div>
                <span className="popular-item-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Ghana-specific Services */}
        <div style={{ marginBottom: '24px' }}>
          <div className="section-header">
            <h3 className="section-title">{t.ghanaServices || '🇬🇭 Ghana Specialized Services'}</h3>
            <Link href="/categories" className="section-action">{t.seeAll || 'More'}</Link>
          </div>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
            {[
              { emoji: '💧', name: 'Water Tank Repair', id: 'plumbing' },
              { emoji: '☀️', name: 'Inverter & Solar', id: 'electrical' },
              { emoji: '⚙️', name: 'Generator Service', id: 'electrical' },
              { emoji: '📹', name: 'CCTV Setup', id: 'general' },
              { emoji: '📺', name: 'DSTV Installation', id: 'general' },
              { emoji: '⛽', name: 'Borehole & Pump', id: 'plumbing' },
            ].map((item) => (
              <Link
                key={item.name}
                href={`/services/${item.id}`}
                className="chip"
                style={{ background: 'var(--primary-lighter)', whiteSpace: 'nowrap' }}
              >
                <span>{item.emoji}</span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Bookings & Rebook */}
        {recentBookings.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <div className="section-header">
              <h3 className="section-title">{t.recentBookings || 'Recent Bookings'}</h3>
              <Link href="/bookings" className="section-action">{t.viewAll || 'View All'}</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentBookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-card-icon">
                    {booking.emoji}
                  </div>
                  <div className="booking-card-info">
                    <div className="booking-card-title">{booking.service}</div>
                    <div className="booking-card-date">{booking.date} · {booking.time}</div>
                    <span className={`booking-card-status status-${booking.status}`}>
                      {booking.status === 'progress' && '● In Progress'}
                      {booking.status === 'completed' && '✓ Completed'}
                      {booking.status === 'cancelled' && '✕ Cancelled'}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="booking-card-price">GHS {booking.price}</div>
                    <Link
                      href={`/services/${booking.category}`}
                      style={{ fontSize: '11px', color: 'var(--primary-dark)', fontWeight: '700', textDecoration: 'underline' }}
                    >
                      Rebook
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Operations Admin Portal Banner */}
        <div className="card" style={{ background: 'var(--bg-secondary)', padding: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '14px' }}>
              🏢 FixAm Operations HQ
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Oversee artisan vettings, dispatches & revenues
            </div>
          </div>
          <Link href="/admin" className="btn btn-secondary btn-sm">
            Launch Admin
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
