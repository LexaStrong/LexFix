'use client';

import { useRouter } from 'next/navigation';

export default function JobDetailsPage() {
  const router = useRouter();

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Job Details</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Job Info */}
        <div className="card" style={{ marginBottom: '20px', background: 'var(--primary-lighter)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '700' }}>Tap Repair</h3>
            <span className="booking-card-status status-progress">● Accepted</span>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Booking ID: #FX002345
          </div>
        </div>

        {/* Details */}
        <div className="booking-summary" style={{ marginBottom: '20px' }}>
          <div className="booking-summary-row">
            <span className="booking-summary-label">👤 Customer</span>
            <span className="booking-summary-value">Ama Mensah</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">📞 Phone</span>
            <span className="booking-summary-value">+233 24 123 4567</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">📍 Address</span>
            <span className="booking-summary-value" style={{ textAlign: 'right', maxWidth: '180px' }}>
              East Legon, Accra
            </span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">📝 Notes</span>
            <span className="booking-summary-value" style={{ textAlign: 'right', maxWidth: '200px' }}>
              Tap in kitchen leaking
            </span>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }}>
            💬 Chat
          </button>
          <button className="btn btn-secondary" style={{ flex: 1 }}>
            📞 Call
          </button>
        </div>

        {/* Map */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          📍 Location
        </h3>
        <div className="map-container">
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #e8f4e8, #d4e8d4)',
            gap: '8px',
          }}>
            <span style={{ fontSize: '32px' }}>🗺️</span>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>East Legon, Accra</span>
          </div>
        </div>
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={() => router.push('/dashboard')}
          id="start-job"
        >
          Start Job →
        </button>
      </div>
    </div>
  );
}
