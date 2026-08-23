'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';

export default function BookingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('upcoming');
  const { bookings } = useApp();

  const filtered = {
    upcoming: bookings.filter(b => b.status === 'progress'),
    past: bookings.filter(b => b.status === 'completed'),
    cancelled: bookings.filter(b => b.status === 'cancelled'),
  };

  const currentList = filtered[activeTab] || [];

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ width: '40px' }}></div>
        <h1 className="page-header-title">My Bookings</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Tabs */}
        <div className="tabs">
          {['upcoming', 'past', 'cancelled'].map(tab => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Booking List */}
        {currentList.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {currentList.map((booking, index) => (
              <div
                key={booking.id}
                className="booking-card"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="booking-card-icon">
                  {booking.emoji}
                </div>
                <div className="booking-card-info">
                  <div className="booking-card-title">{booking.service}</div>
                  <div className="booking-card-date">
                    {booking.provider} · {booking.date}
                  </div>
                  <div className="booking-card-date">{booking.time}</div>
                  <span className={`booking-card-status status-${booking.status}`}>
                    {booking.status === 'progress' && '● In Progress'}
                    {booking.status === 'completed' && '✓ Completed'}
                    {booking.status === 'cancelled' && '✕ Cancelled'}
                  </span>
                </div>
                <div className="booking-card-price">GHS {booking.price + booking.serviceCharge}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
            <p style={{ fontSize: '15px', fontWeight: '600', marginBottom: '4px' }}>No bookings yet</p>
            <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
              Your {activeTab} bookings will appear here
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
