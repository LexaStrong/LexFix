'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';
import { providers } from '@/data/providers';
import { IconHeart, IconShieldCheck, IconStar, IconPhone } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, toggleFavorite } = useApp();
  const { addToast } = useToast();

  const favoriteProviders = providers.filter(p => favorites.includes(p.id));

  const handleQuickRebook = (provider) => {
    addToast({ title: 'Quick Rebook Initiated', message: `Setting up instant booking with ${provider.name}`, type: 'success' });
    router.push(`/services/${provider.category}`);
  };

  return (
    <div className="page">
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Favorite Artisans & Rebook</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Your trusted, vetted artisans saved for fast 1-tap repeat jobs.
        </p>

        {favoriteProviders.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {favoriteProviders.map((provider) => (
              <div key={provider.id} className="card" style={{ padding: '16px', position: 'relative' }}>
                <button
                  onClick={() => toggleFavorite(provider.id)}
                  style={{ position: 'absolute', top: '16px', right: '16px', color: '#EF4444' }}
                >
                  <IconHeart size={20} fill="#EF4444" color="#EF4444" />
                </button>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'var(--primary-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    flexShrink: 0
                  }}>
                    👨‍🔧
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '16px' }}>{provider.name}</span>
                      <IconShieldCheck size={16} color="var(--primary-dark)" />
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--primary-dark)', fontWeight: '600' }}>
                      {provider.badge}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--primary)', fontWeight: '700' }}>
                        ★ {provider.rating}
                      </span>
                      <span>·</span>
                      <span>{provider.completedJobs} jobs done</span>
                      <span>·</span>
                      <span>{provider.location}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '16px', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                  <Link href={`/messages/${provider.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                    💬 Chat
                  </Link>
                  <button
                    onClick={() => handleQuickRebook(provider)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1.5 }}
                  >
                    ⚡ Quick Rebook
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⭐</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '6px' }}>
              No Favorites Saved Yet
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '20px' }}>
              Tap the heart icon on any artisan profile to save them for quick repeat bookings.
            </p>
            <Link href="/categories" className="btn btn-primary btn-sm">
              Browse Artisans
            </Link>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
