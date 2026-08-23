'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';

function BookServiceContent() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { setCurrentBooking } = useApp();

  const serviceName = searchParams.get('name') || 'Service';
  const servicePrice = parseInt(searchParams.get('price') || '50');
  const categoryId = searchParams.get('category') || 'general';

  const [form, setForm] = useState({
    date: '',
    time: '',
    addressType: 'Home',
    address: '',
    city: 'Accra',
    notes: '',
  });

  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const initMap = useCallback(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const accra = { lat: 5.6037, lng: -0.1870 };

    const map = new window.google.maps.Map(mapRef.current, {
      center: accra,
      zoom: 14,
      disableDefaultUI: true,
      zoomControl: true,
    });

    const marker = new window.google.maps.Marker({
      position: accra,
      map,
      draggable: true,
      title: 'Service Location',
    });

    marker.addListener('dragend', () => {
      const pos = marker.getPosition();
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat: pos.lat(), lng: pos.lng() } }, (results, status) => {
        if (status === 'OK' && results[0]) {
          update('address', results[0].formatted_address);
        }
      });
    });

    map.addListener('click', (e) => {
      marker.setPosition(e.latLng);
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat: e.latLng.lat(), lng: e.latLng.lng() } }, (results, status) => {
        if (status === 'OK' && results[0]) {
          update('address', results[0].formatted_address);
        }
      });
    });

    mapInstanceRef.current = map;
    markerRef.current = marker;
    setMapLoaded(true);
  }, []);

  useEffect(() => {
    if (window.google && window.google.maps) {
      initMap();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = initMap;
    script.onerror = () => {
      setMapLoaded(false);
    };
    document.head.appendChild(script);
  }, [initMap]);

  const handleContinue = () => {
    setCurrentBooking({
      serviceId: id,
      serviceName: serviceName,
      price: servicePrice,
      category: categoryId,
      ...form,
    });
    router.push('/confirm');
  };

  useEffect(() => {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    update('date', dateStr);
  }, []);

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>
          ←
        </button>
        <h1 className="page-header-title">Book Service</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', background: 'var(--primary-lighter)' }}>
          <div style={{ fontSize: '28px' }}>🔧</div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '15px' }}>{serviceName}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Starting from GHS {servicePrice}</div>
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Select Date & Time
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
          <div className="input-group">
            <label className="input-label">Date</label>
            <input
              type="date"
              className="input-field"
              value={form.date}
              onChange={(e) => update('date', e.target.value)}
              id="book-date"
            />
          </div>
          <div className="input-group">
            <label className="input-label">Time</label>
            <input
              type="time"
              className="input-field"
              value={form.time}
              onChange={(e) => update('time', e.target.value)}
              id="book-time"
            />
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          📍 Service Location
        </h3>

        <div className="map-container" ref={mapRef}>
          {!mapLoaded && (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #e8f4e8, #d4e8d4)',
              color: 'var(--text-secondary)',
              gap: '8px',
            }}>
              <span style={{ fontSize: '32px' }}>🗺️</span>
              <span style={{ fontSize: '13px' }}>Tap to select location on map</span>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Accra, Ghana</span>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
            Add Address
          </h3>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {['Home', 'Apartment', 'Office'].map(type => (
              <button
                key={type}
                className={`chip ${form.addressType === type ? 'active' : ''}`}
                onClick={() => update('addressType', type)}
              >
                {type === 'Home' && '🏠'}
                {type === 'Apartment' && '🏢'}
                {type === 'Office' && '💼'}
                {' '}{type}
              </button>
            ))}
          </div>

          <div className="input-group" style={{ marginBottom: '12px' }}>
            <label className="input-label">Street Address</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter full address"
              value={form.address}
              onChange={(e) => update('address', e.target.value)}
              id="book-address"
            />
          </div>

          <div className="input-group">
            <label className="input-label">City / Area</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. East Legon, Accra"
              value={form.city}
              onChange={(e) => update('city', e.target.value)}
              id="book-city"
            />
          </div>
        </div>

        <div className="input-group" style={{ marginBottom: '24px' }}>
          <label className="input-label">Additional Notes (Optional)</label>
          <textarea
            className="input-field"
            placeholder="Describe the issue..."
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            rows="3"
            style={{ resize: 'none' }}
            id="book-notes"
          />
        </div>
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={handleContinue}
          id="book-continue"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default function BookServicePage() {
  return (
    <Suspense fallback={<div className="page" style={{ padding: '40px', textAlign: 'center' }}>Loading booking details...</div>}>
      <BookServiceContent />
    </Suspense>
  );
}
