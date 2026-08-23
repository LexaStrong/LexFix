'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();

  const recentBookings = [
    { id: 'b1', service: 'Tap Repair', status: 'completed', price: 50, emoji: '🚰', date: 'Today, 10:00 AM' },
    { id: 'b2', service: 'Pipe Repair', status: 'progress', price: 80, emoji: '🔧', date: 'Today, 2:00 PM' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Welcome back,</div>
          <h1 className="page-header-title">John! 👋</h1>
        </div>
        <button className="btn btn-icon" style={{ background: 'var(--bg-secondary)', fontSize: '18px' }}>
          🔔
        </button>
      </div>

      <div className="page-content">
        {/* Earnings Card */}
        <div className="dashboard-earnings">
          <div className="dashboard-earnings-label">Earnings / This Month</div>
          <div className="dashboard-earnings-amount">GHS 1,250</div>
          <div className="dashboard-stats">
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">24</div>
              <div className="dashboard-stat-label">Jobs Completed</div>
            </div>
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">4.7</div>
              <div className="dashboard-stat-label">Rating</div>
            </div>
            <div className="dashboard-stat">
              <div className="dashboard-stat-value">3</div>
              <div className="dashboard-stat-label">Pending</div>
            </div>
          </div>
        </div>

        {/* New Job Request */}
        <div style={{ marginBottom: '24px' }}>
          <div className="section-header">
            <h3 className="section-title">New Requests</h3>
          </div>
          <Link href="/job-request" className="job-request-card" id="new-job-request">
            <div className="job-request-header">
              <span className="job-request-badge">🔔 New Job Request!</span>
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
          </Link>
        </div>

        {/* Recent Bookings */}
        <div>
          <div className="section-header">
            <h3 className="section-title">Bookings</h3>
            <span className="section-action">View All</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-card-icon">{booking.emoji}</div>
                <div className="booking-card-info">
                  <div className="booking-card-title">{booking.service}</div>
                  <div className="booking-card-date">{booking.date}</div>
                  <span className={`booking-card-status status-${booking.status}`}>
                    {booking.status === 'progress' ? '● In Progress' : '✓ Completed'}
                  </span>
                </div>
                <div className="booking-card-price">GHS {booking.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
