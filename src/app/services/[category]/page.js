'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { categories } from '@/data/categories';
import { services } from '@/data/services';
import { providers, formatReviewCount } from '@/data/providers';
import { useApp } from '@/context/AppContext';
import { IconShieldCheck, IconHeart, IconSearch, IconPhone } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

export default function ServiceListPage() {
  const { category } = useParams();
  const router = useRouter();
  const { favorites, toggleFavorite } = useApp();
  const { addToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('services'); // 'services' or 'providers'

  const categoryData = categories.find(c => c.id === category) || categories[0];
  const categoryServices = services[category] || [];
  const categoryProviders = providers.filter(p => p.category === category);

  const filteredServices = categoryServices.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">{categoryData.name}</h1>
        <Link href={`/quote?category=${category}`} className="btn btn-secondary btn-sm" style={{ padding: '6px 12px' }}>
          📝 Quote
        </Link>
      </div>

      <div className="page-content">
        {/* Search */}
        <div className="search-bar" style={{ marginBottom: '16px' }}>
          <span className="search-bar-icon"><IconSearch size={18} /></span>
          <input
            type="text"
            placeholder={`Search ${categoryData.name}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* View Toggle */}
        <div className="tabs" style={{ marginBottom: '18px' }}>
          <button
            className={`tab ${viewMode === 'services' ? 'active' : ''}`}
            onClick={() => setViewMode('services')}
          >
            Services List ({categoryServices.length})
          </button>
          <button
            className={`tab ${viewMode === 'providers' ? 'active' : ''}`}
            onClick={() => setViewMode('providers')}
          >
            Verified Artisans ({categoryProviders.length || 2})
          </button>
        </div>

        {viewMode === 'services' ? (
          /* Services List */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredServices.map((service, index) => (
              <Link
                key={service.id}
                href={`/service/${service.id}?category=${category}`}
                className="category-card animate-fade-in-up"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="category-card-icon" style={{ background: `${categoryData.color}15`, fontSize: '24px' }}>
                  {service.emoji}
                </div>
                <div className="category-card-info">
                  <div className="category-card-name">{service.name}</div>
                  <div className="category-card-desc">{service.description}</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--success)', marginTop: '4px' }}>
                    from GHS {service.price}
                  </div>
                </div>
                <span className="category-card-arrow">›</span>
              </Link>
            ))}
          </div>
        ) : (
          /* Artisans List with Verification Badges */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {(categoryProviders.length > 0 ? categoryProviders : providers.slice(0, 3)).map((provider, index) => {
              const isFav = favorites.includes(provider.id);
              return (
                <div
                  key={provider.id}
                  className="card animate-fade-in-up"
                  style={{ animationDelay: `${index * 60}ms`, padding: '16px', position: 'relative' }}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(provider.id); }}
                    style={{ position: 'absolute', top: '16px', right: '16px', color: isFav ? '#EF4444' : 'var(--text-tertiary)' }}
                  >
                    <IconHeart size={18} fill={isFav ? '#EF4444' : 'none'} color={isFav ? '#EF4444' : 'currentColor'} />
                  </button>

                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: 'var(--primary-gradient)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '26px',
                      flexShrink: 0
                    }}>
                      👨‍🔧
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '15px' }}>{provider.name}</span>
                        <IconShieldCheck size={16} color="var(--primary-dark)" />
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--primary-dark)', fontWeight: '600' }}>
                        🛡️ {provider.tierLabel || 'Vetted Master Artisan'}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        {provider.experience} yrs exp · {provider.completedJobs || 280} jobs completed
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', background: 'var(--bg-secondary)', padding: '8px 12px', borderRadius: '8px', marginBottom: '12px' }}>
                    <span>📍 <strong>{provider.location}</strong> ({provider.distanceKm || 2} km away)</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '700' }}>★ {provider.rating} ({formatReviewCount(provider.reviews)})</span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Link
                      href={`/messages/${provider.id}`}
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                    >
                      💬 Chat
                    </Link>
                    <Link
                      href={`/service/${categoryServices[0]?.id || 'tap-repair'}?category=${category}`}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1.5 }}
                    >
                      Book Artisan →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
