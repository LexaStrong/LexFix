'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { categories } from '@/data/categories';

export default function BusinessSetupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    businessName: '',
    category: '',
    description: '',
  });

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Business Setup</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Tell us about your business
        </p>

        {/* Profile Photo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            fontSize: '36px',
            cursor: 'pointer',
            border: '3px dashed var(--border)',
          }}>
            📷
          </div>
          <p style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600' }}>
            + Profile Photo
          </p>
        </div>

        <div className="auth-form">
          <div className="input-group">
            <label className="input-label">Business Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Your business name"
              value={form.businessName}
              onChange={(e) => update('businessName', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Service Category</label>
            <select
              className="input-field"
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
              style={{ appearance: 'auto' }}
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Service Description</label>
            <textarea
              className="input-field"
              placeholder="Describe your services..."
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              rows="3"
              style={{ resize: 'none' }}
            />
          </div>
        </div>
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={() => router.push('/documents')}
          id="business-continue"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
