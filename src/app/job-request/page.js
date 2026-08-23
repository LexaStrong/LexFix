'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function JobRequestPage() {
  const router = useRouter();

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">New Job Request!</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <div className="job-request-card" style={{ marginBottom: '24px' }}>
          <div className="job-request-header">
            <span className="job-request-badge">🔧 Plumbing</span>
          </div>

          <h3 className="job-request-title">Tap Repair</h3>

          <div className="job-request-detail">
            <span>📍</span> East Legon, Accra
          </div>
          <div className="job-request-detail">
            <span>💰</span> Budget: GHS 50
          </div>
          <div className="job-request-detail">
            <span>📏</span> Distance: 2.4 km
          </div>
          <div className="job-request-detail">
            <span>📝</span> Tap in kitchen leaking
          </div>

          <div className="job-request-actions">
            <button
              className="btn btn-outline"
              style={{ flex: 1 }}
              onClick={() => router.push('/dashboard')}
            >
              Decline
            </button>
            <Link href="/job-details" className="btn btn-primary" style={{ flex: 1 }} id="accept-job">
              Accept Job
            </Link>
          </div>
        </div>

        {/* Customer Info */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Customer
        </h3>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
          }}>
            👤
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600' }}>Ama Mensah</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>+233 24 123 4567</div>
          </div>
          <button className="btn btn-secondary btn-sm">View Details</button>
        </div>
      </div>
    </div>
  );
}
