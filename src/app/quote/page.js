'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/components/ui/Toast';
import { categories } from '@/data/categories';
import { IconCamera, IconCalendar, IconMapPin, IconShieldCheck } from '@/components/ui/Icons';

function QuoteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'plumbing';
  const { addQuote, selectedLocation } = useApp();
  const { t } = useLanguage();
  const { addToast } = useToast();

  const [category, setCategory] = useState(initialCategory);
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('standard');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [photos, setPhotos] = useState(['/images/mock-pipe.jpg']);
  const [submitted, setSubmitted] = useState(false);

  const handleAddPhoto = () => {
    setPhotos(prev => [...prev, `/images/mock-issue-${prev.length + 1}.jpg`]);
    addToast({ title: 'Photo Attached', message: 'Inspection photo added to quote request.', type: 'success' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      addToast({ title: 'Please Describe Issue', message: 'Provide a brief summary for the artisan.', type: 'warning' });
      return;
    }

    const catObj = categories.find(c => c.id === category) || categories[0];

    addQuote({
      service: `${catObj.name} Custom Inspection & Repair`,
      category,
      description,
      urgency,
      preferredDate: date,
      photosCount: photos.length,
      address: selectedLocation,
      estimatedPrice: urgency === 'emergency' ? 120 : 60,
    });

    setSubmitted(true);
    addToast({ title: 'Quote Request Dispatched!', message: 'Verified artisans in your area are preparing quotes.', type: 'success' });

    setTimeout(() => {
      router.push('/messages/james-mensah');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center', padding: '24px' }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          marginBottom: '16px',
          animation: 'scaleIn 0.5s var(--ease-out)'
        }}>
          📋
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', marginBottom: '8px' }}>
          Quote Request Sent!
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '300px', lineHeight: '1.5', marginBottom: '24px' }}>
          Top vetted artisans near {selectedLocation} have received your photos and will reply in your Chat within minutes.
        </p>
        <div style={{ fontSize: '12px', color: 'var(--primary-dark)', fontWeight: '600' }}>
          Redirecting to Artisan Chat...
        </div>
      </div>
    );
  }

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">{t.quotes?.title || 'Request a Quote'}</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Intro Card */}
        <div className="card" style={{ background: 'var(--primary-lighter)', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '18px' }}>💡</span>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '14px' }}>
              Ghana Free Inspection & Custom Pricing
            </span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Not sure of the exact repair needed? Upload photos and request an on-site inspection. Handymen send custom quotes directly to your chat.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Category Selector */}
          <div className="input-group">
            <label className="input-label">Trade / Category</label>
            <select
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ appearance: 'auto' }}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="input-group">
            <label className="input-label">{t.quotes?.describeIssue || 'Describe the Issue'}</label>
            <textarea
              className="input-field"
              rows={4}
              placeholder="e.g. The water pipe connected to my overhead poly tank is leaking onto the ceiling. I need someone with PPR heat-welding tools."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'none' }}
              required
            />
          </div>

          {/* Photo / Video Upload Preview */}
          <div className="input-group">
            <label className="input-label">{t.quotes?.photoUpload || 'Upload Photos / Video of Issue'}</label>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {photos.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '12px',
                    background: 'var(--bg-secondary)',
                    border: '2px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    position: 'relative'
                  }}
                >
                  📸
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '2px' }}>Photo {i + 1}</span>
                  <span
                    onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))}
                    style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-6px',
                      background: 'var(--emergency)',
                      color: 'white',
                      borderRadius: '50%',
                      width: '18px',
                      height: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      cursor: 'pointer'
                    }}
                  >
                    ✕
                  </span>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddPhoto}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '12px',
                  border: '2px dashed var(--primary)',
                  background: 'var(--primary-lighter)',
                  color: 'var(--primary-dark)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  cursor: 'pointer'
                }}
              >
                <IconCamera size={22} />
                <span style={{ fontSize: '10px', fontWeight: '700' }}>+ Add Photo</span>
              </button>
            </div>
          </div>

          {/* Inspection Date */}
          <div className="input-group">
            <label className="input-label">{t.quotes?.preferredDate || 'Preferred Date & Time'}</label>
            <input
              type="date"
              className="input-field"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Urgency */}
          <div className="input-group">
            <label className="input-label">Urgency Level</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                className={`chip ${urgency === 'standard' ? 'active' : ''}`}
                onClick={() => setUrgency('standard')}
                style={{ justifyContent: 'center' }}
              >
                🕒 Standard (Within 24h)
              </button>
              <button
                type="button"
                className={`chip ${urgency === 'emergency' ? 'active' : ''}`}
                onClick={() => setUrgency('emergency')}
                style={{
                  justifyContent: 'center',
                  background: urgency === 'emergency' ? 'var(--emergency)' : '',
                  color: urgency === 'emergency' ? 'white' : ''
                }}
              >
                ⚡ Urgent (Next 2 hrs)
              </button>
            </div>
          </div>

          {/* Location summary */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--primary)' }}>📍</span>
            <span>Inspection Location: <strong>{selectedLocation}</strong></span>
          </div>

          <div style={{ marginTop: '8px' }}>
            <button type="submit" className="btn btn-primary btn-block btn-lg" id="submit-quote-btn">
              {t.quotes?.submitRequest || 'Send Quote Request to Artisans'} →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function RequestQuotePage() {
  return (
    <Suspense fallback={<div className="page" style={{ padding: '40px', textAlign: 'center' }}>Loading quote request...</div>}>
      <QuoteContent />
    </Suspense>
  );
}
