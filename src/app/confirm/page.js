'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function ConfirmBookingPage() {
  const router = useRouter();
  const { currentBooking } = useApp();

  const booking = currentBooking || {
    serviceName: 'Tap Repair',
    price: 50,
    date: '2025-11-24',
    time: '10:00',
    address: 'East Legon, Accra',
    addressType: 'Home',
  };

  const serviceCharge = 10;
  const total = booking.price + serviceCharge;

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleConfirm = () => {
    router.push('/finding');
  };

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>
          ←
        </button>
        <h1 className="page-header-title">Confirm Booking</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Service Icon */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            margin: '0 auto 12px',
          }}>
            🔧
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '700' }}>
            {booking.serviceName}
          </h2>
        </div>

        {/* Booking Summary */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Booking Summary
        </h3>
        <div className="booking-summary" style={{ marginBottom: '24px' }}>
          <div className="booking-summary-row">
            <span className="booking-summary-label">📅 Date</span>
            <span className="booking-summary-value">{formatDate(booking.date)}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">🕐 Time</span>
            <span className="booking-summary-value">{booking.time || '10:00 AM'}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">📍 Address</span>
            <span className="booking-summary-value" style={{ textAlign: 'right', maxWidth: '180px' }}>
              {booking.address || 'East Legon, Accra'}
            </span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">🏠 Type</span>
            <span className="booking-summary-value">{booking.addressType || 'Home'}</span>
          </div>
        </div>

        {/* Price Details */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Price Details
        </h3>
        <div className="booking-summary">
          <div className="booking-summary-row">
            <span className="booking-summary-label">{booking.serviceName}</span>
            <span className="booking-summary-value">GHS {booking.price}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Service Charge</span>
            <span className="booking-summary-value">GHS {serviceCharge}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label" style={{ fontWeight: '700', fontSize: '15px' }}>Total</span>
            <span className="booking-summary-total">GHS {total}</span>
          </div>
        </div>

        {/* Note */}
        {booking.notes && (
          <div style={{ marginTop: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-secondary)' }}>
              Notes
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              {booking.notes}
            </p>
          </div>
        )}
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={handleConfirm}
          id="confirm-booking-btn"
        >
          Confirm Booking — GHS {total}
        </button>
      </div>
    </div>
  );
}
