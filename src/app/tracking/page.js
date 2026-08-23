'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TrackingPage() {
  const router = useRouter();
  const [status, setStatus] = useState('arriving'); // arriving -> working -> done
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // Initialize tracking map
  const initMap = useCallback(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const accra = { lat: 5.6037, lng: -0.1870 };
    const handymanPos = { lat: 5.6100, lng: -0.1830 };

    const map = new window.google.maps.Map(mapRef.current, {
      center: accra,
      zoom: 14,
      disableDefaultUI: true,
      zoomControl: true,
      styles: [
        { featureType: 'poi', stylers: [{ visibility: 'off' }] },
      ],
    });

    // Your location marker
    new window.google.maps.Marker({
      position: accra,
      map,
      title: 'Your Location',
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: '#F5A623',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      },
    });

    // Handyman marker
    new window.google.maps.Marker({
      position: handymanPos,
      map,
      title: 'James Mensah',
    });

    mapInstanceRef.current = map;
  }, []);

  useEffect(() => {
    if (window.google && window.google.maps) {
      initMap();
    } else {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, [initMap]);

  return (
    <div className="page" style={{ paddingBottom: '0' }}>
      <div className="page-header" style={{ position: 'absolute', zIndex: 10, width: '100%', background: 'transparent' }}>
        <button className="page-header-back" onClick={() => router.back()} style={{ background: 'white' }}>
          ←
        </button>
        <h1 className="page-header-title" style={{ background: 'white', padding: '4px 16px', borderRadius: 'var(--radius-pill)', fontSize: '14px' }}>
          {status === 'arriving' ? '🚗 Arriving in 15 min' : status === 'working' ? '🔧 Work in Progress' : '✅ Completed'}
        </h1>
        <div style={{ width: '40px' }}></div>
      </div>

      {/* Map */}
      <div ref={mapRef} style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #e8f4e8, #d4e8d4)' }}>
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '8px',
        }}>
          <span style={{ fontSize: '48px' }}>🗺️</span>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Live tracking</span>
        </div>
      </div>

      {/* Booking Details */}
      <div style={{ padding: '20px', background: 'white', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', marginTop: '-20px', position: 'relative' }}>
        <div style={{ width: '40px', height: '4px', background: 'var(--border)', borderRadius: '2px', margin: '0 auto 20px' }}></div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          My Booking
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
            👨‍🔧
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600' }}>James Mensah</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Tap Repair · Booking ID: #FX002345</div>
          </div>
          <span className="booking-card-status status-progress">● In Progress</span>
        </div>

        <div className="booking-summary" style={{ marginBottom: '16px' }}>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Arrival Time</span>
            <span className="booking-summary-value">10:30 AM</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">Address</span>
            <span className="booking-summary-value">East Legon, Accra</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} id="tracking-chat">
            💬 Chat
          </button>
          <button className="btn btn-secondary" style={{ flex: 1 }} id="tracking-call">
            📞 Call
          </button>
          <Link href="/completed" className="btn btn-primary" style={{ flex: 1 }} id="tracking-complete">
            Complete →
          </Link>
        </div>

        <button
          className="btn btn-ghost btn-block"
          onClick={() => router.push('/home')}
          style={{ marginTop: '12px', color: 'var(--emergency)' }}
          id="cancel-booking"
        >
          Cancel Booking
        </button>
      </div>
    </div>
  );
}
