'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AssignedPage() {
  const router = useRouter();

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <div style={{ width: '40px' }}></div>
        <h1 className="page-header-title">Handyman Assigned!</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <div className="assigned-card">
          <div className="assigned-avatar">
            <div style={{
              width: '100%',
              height: '100%',
              background: 'var(--primary-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
            }}>
              👨‍🔧
            </div>
          </div>

          <h2 className="assigned-name">James Mensah</h2>

          <div className="assigned-rating">
            <span className="provider-card-rating">★ 4.9</span>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>(4.2k reviews)</span>
          </div>

          <div className="assigned-details">
            <div className="assigned-detail">
              <div className="assigned-detail-label">ETA</div>
              <div className="assigned-detail-value">20 mins</div>
            </div>
            <div className="assigned-detail">
              <div className="assigned-detail-label">Distance</div>
              <div className="assigned-detail-value">2.4 km</div>
            </div>
            <div className="assigned-detail">
              <div className="assigned-detail-label">Experience</div>
              <div className="assigned-detail-value">8 yrs</div>
            </div>
          </div>

          <div className="assigned-actions">
            <button className="btn btn-secondary" id="assigned-chat">
              💬 Chat
            </button>
            <button className="btn btn-primary" id="assigned-call">
              📞 Call
            </button>
          </div>
        </div>

        {/* Booking Info */}
        <div className="booking-summary" style={{ marginTop: '24px' }}>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Booking ID</span>
            <span className="booking-summary-value">#FX002345</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Service</span>
            <span className="booking-summary-value">Tap Repair</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Arrival Time</span>
            <span className="booking-summary-value">10:30 AM</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Address</span>
            <span className="booking-summary-value" style={{ textAlign: 'right', maxWidth: '180px' }}>
              East Legon, Accra
            </span>
          </div>
        </div>
      </div>

      <div className="fixed-bottom" style={{ display: 'flex', gap: '12px' }}>
        <button
          className="btn btn-outline"
          onClick={() => router.push('/home')}
          style={{ flex: 1 }}
        >
          Cancel
        </button>
        <Link href="/tracking" className="btn btn-primary" style={{ flex: 2 }} id="view-booking-btn">
          View Booking
        </Link>
      </div>
    </div>
  );
}
