'use client';

import { Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/data/services';
import { categories } from '@/data/categories';
import { providers } from '@/data/providers';
import { IconShieldCheck, IconCheckCircle, IconStar, IconCamera } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

function ServiceDetailContent() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get('category') || 'plumbing';
  const router = useRouter();
  const { addToast } = useToast();

  const categoryServices = services[categoryId] || [];
  const service = categoryServices.find(s => s.id === id) || {
    id: id,
    name: 'Tap & Plumbing Repair',
    description: 'Fix leaking or faulty taps, valves, faucets, mixers',
    price: 50,
    emoji: '🔧',
  };

  const category = categories.find(c => c.id === categoryId);
  const relevantProviders = providers.filter(p => p.category === categoryId);
  const featuredProvider = relevantProviders[0] || providers[0];

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      {/* Header Image */}
      <div className="service-detail-image" style={{
        background: category ? `linear-gradient(135deg, ${category.color}35, ${category.color}15)` : 'var(--primary-gradient)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        <div style={{ fontSize: '72px' }}>{service.emoji}</div>
        <button
          className="page-header-back"
          onClick={() => router.back()}
          style={{ position: 'absolute', top: '16px', left: '16px' }}
        >
          ←
        </button>
      </div>

      <div className="service-detail-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="service-detail-title">{service.name}</h1>
            <div className="service-detail-price">Starting from GHS {service.price}</div>
          </div>
          <span style={{
            background: 'var(--success-light)',
            color: 'var(--success)',
            padding: '4px 10px',
            borderRadius: '100px',
            fontSize: '11px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <IconShieldCheck size={14} /> Vetted Artisans
          </span>
        </div>

        <div className="service-detail-rating" style={{ marginBottom: '16px' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <span key={star} className="star filled" style={{ color: 'var(--primary)' }}>★</span>
          ))}
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', marginLeft: '4px' }}>
            4.9 (420+ Accra Reviews)
          </span>
        </div>

        {/* Description */}
        <div className="service-detail-section">
          <h3 className="service-detail-section-title">Service Details</h3>
          <p className="service-detail-desc">
            {service.description}. Certified trade-tested technicians arrive fully equipped with tools and standard replacement fixtures. Includes our 30-day FixAm guarantee.
          </p>
        </div>

        {/* Before & After Community Showcase */}
        {featuredProvider?.portfolio?.length > 0 && (
          <div className="service-detail-section">
            <h3 className="service-detail-section-title">📸 Verified Job Portfolio (Accra)</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {featuredProvider.portfolio.map((item, idx) => (
                <div key={idx} className="card" style={{ padding: '14px', background: 'var(--bg-secondary)' }}>
                  <div style={{ fontWeight: '700', fontSize: '13px', marginBottom: '4px' }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '8px' }}>📍 {item.location}</div>
                  <div style={{ fontSize: '12px', color: '#EF4444', marginBottom: '2px' }}>
                    🔴 <strong>Before:</strong> {item.before}
                  </div>
                  <div style={{ fontSize: '12px', color: '#10B981', marginBottom: '8px' }}>
                    🟢 <strong>After:</strong> {item.after}
                  </div>
                  <p style={{ fontSize: '11px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* How It Works */}
        <div className="service-detail-section">
          <h3 className="service-detail-section-title">How It Works</h3>
          <div className="how-it-works-step">
            <div className="how-it-works-num">1</div>
            <div className="how-it-works-text">Choose instant booking or request on-site inspection</div>
          </div>
          <div className="how-it-works-step">
            <div className="how-it-works-num">2</div>
            <div className="how-it-works-text">Nearest verified technician dispatched within 20 mins</div>
          </div>
          <div className="how-it-works-step">
            <div className="how-it-works-num">3</div>
            <div className="how-it-works-text">Repair completed & tested with 30-day FixAm guarantee</div>
          </div>
        </div>

        {/* Pricing breakdown */}
        <div className="service-detail-section">
          <h3 className="service-detail-section-title">Estimated Cost</h3>
          <div className="booking-summary">
            <div className="booking-summary-row">
              <span className="booking-summary-label">Standard Labor & Inspection</span>
              <span className="booking-summary-value">GHS {service.price}</span>
            </div>
            <div className="booking-summary-row">
              <span className="booking-summary-label">FixAm Insurance / Escrow Protection</span>
              <span className="booking-summary-value">GHS 10</span>
            </div>
            <div className="booking-summary-row">
              <span className="booking-summary-label" style={{ fontWeight: '700' }}>Estimated Total</span>
              <span className="booking-summary-total">GHS {service.price + 10}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dual CTA Bottom Bar */}
      <div className="fixed-bottom" style={{ display: 'flex', gap: '10px' }}>
        <Link
          href={`/quote?category=${categoryId}`}
          className="btn btn-outline"
          style={{ flex: 1, padding: '12px' }}
        >
          📷 Request Quote
        </Link>
        <Link
          href={`/book/${service.id}?category=${categoryId}&price=${service.price}&name=${encodeURIComponent(service.name)}`}
          className="btn btn-primary"
          style={{ flex: 1.5, padding: '12px' }}
          id="book-service-btn"
        >
          Instant Book →
        </Link>
      </div>
    </div>
  );
}

export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<div className="page" style={{ padding: '40px', textAlign: 'center' }}>Loading service info...</div>}>
      <ServiceDetailContent />
    </Suspense>
  );
}
