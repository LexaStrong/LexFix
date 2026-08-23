'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNav from '@/components/layout/BottomNav';
import { useToast } from '@/components/ui/Toast';
import { IconShieldCheck, IconAlertTriangle, IconCheckCircle, IconClock } from '@/components/ui/Icons';

const pendingArtisans = [
  {
    id: 'art-101',
    name: 'Emmanuel Mensah',
    trade: 'HVAC & AC Technician',
    location: 'Spintex Road, Accra',
    idType: 'Ghana Card (GHA-712891823-1)',
    tradeCert: 'Accra Technical Training Centre (ATTC) Diploma',
    status: 'pending'
  },
  {
    id: 'art-102',
    name: 'Kofi Annan Jr.',
    trade: 'Solar Inverter & Wireman',
    location: 'Madina / Adenta, Accra',
    idType: 'Ghana Card (GHA-991204812-4)',
    tradeCert: 'Energy Commission Certified Wireman License',
    status: 'pending'
  }
];

const activeDispatches = [
  {
    id: 'EMG-891',
    customer: 'David Osei',
    location: 'East Legon (Near A&C Mall)',
    issue: 'Major Flooding & Burst Main PPR Pipe',
    artisan: 'James Mensah',
    status: 'On Route (ETA: 8 mins)',
    urgency: 'critical'
  },
  {
    id: 'EMG-892',
    customer: 'Sarah Mills',
    location: 'Cantonments',
    issue: 'Sparking Distribution Breaker Box',
    artisan: 'Kwame Asante',
    status: 'On Site (Resolving)',
    urgency: 'critical'
  }
];

export default function AdminPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [artisansList, setArtisansList] = useState(pendingArtisans);
  const [activeTab, setActiveTab] = useState('overview'); // overview, verification, emergency, revenue

  const handleApprove = (id, name) => {
    setArtisansList(prev => prev.filter(a => a.id !== id));
    addToast({
      title: 'Artisan Approved & Verified!',
      message: `${name} has been granted Tier 2 Verified status on LexFix.`,
      type: 'success'
    });
  };

  const handleReject = (id, name) => {
    setArtisansList(prev => prev.filter(a => a.id !== id));
    addToast({
      title: 'Application Rejected',
      message: `${name}'s documents were flagged for re-submission.`,
      type: 'warning'
    });
  };

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">LexFix Operations HQ</h1>
        <span style={{ fontSize: '11px', background: '#10B98120', color: '#10B981', padding: '3px 8px', borderRadius: '100px', fontWeight: '700' }}>
          LIVE OPS
        </span>
      </div>

      <div className="page-content">
        {/* Navigation Tabs */}
        <div className="tabs" style={{ marginBottom: '16px' }}>
          {['overview', 'verification', 'emergency'].map(tab => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              style={{ textTransform: 'capitalize' }}
            >
              {tab === 'emergency' ? '🚨 Emergency Radar' : tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="animate-fade-in">
            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div className="card" style={{ padding: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>TOTAL GMV (THIS MONTH)</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', color: 'var(--primary-dark)', marginTop: '4px' }}>
                  GHS 84,250
                </div>
                <div style={{ fontSize: '11px', color: 'var(--success)', marginTop: '2px' }}>+24% vs last month</div>
              </div>

              <div className="card" style={{ padding: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>ACTIVE DISPATCHES</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', color: 'var(--emergency)', marginTop: '4px' }}>
                  12 Active
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Accra & Tema Zones</div>
              </div>

              <div className="card" style={{ padding: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>VERIFIED ARTISANS</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)', marginTop: '4px' }}>
                  482
                </div>
                <div style={{ fontSize: '11px', color: 'var(--primary-dark)', marginTop: '2px' }}>99.2% Satisfaction</div>
              </div>

              <div className="card" style={{ padding: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>DISPUTE RATE</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', color: '#10B981', marginTop: '4px' }}>
                  0.4%
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>LexFix Guarantee Active</div>
              </div>
            </div>

            {/* Quick Actions */}
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: '700', marginBottom: '10px' }}>
              Operations Actions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="btn btn-secondary btn-block"
                onClick={() => setActiveTab('verification')}
                style={{ justifyContent: 'space-between' }}
              >
                <span>🛡️ Review Pending Artisan Vettings ({artisansList.length})</span>
                <span>→</span>
              </button>

              <button
                className="btn btn-secondary btn-block"
                onClick={() => setActiveTab('emergency')}
                style={{ justifyContent: 'space-between', color: 'var(--emergency)' }}
              >
                <span>🚨 Live 24/7 Accra Emergency Dispatch Console</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="animate-fade-in">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
              Pending Artisan Applications ({artisansList.length})
            </h3>

            {artisansList.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {artisansList.map((art) => (
                  <div key={art.id} className="card" style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '16px' }}>{art.name}</span>
                      <span style={{ fontSize: '11px', background: 'var(--primary-light)', padding: '2px 8px', borderRadius: '100px', fontWeight: '600', color: 'var(--primary-dark)' }}>
                        {art.trade}
                      </span>
                    </div>

                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '14px' }}>
                      <div>📍 Location: <strong>{art.location}</strong></div>
                      <div>🪪 ID: <strong>{art.idType}</strong></div>
                      <div>📜 Trade Certification: <strong>{art.tradeCert}</strong></div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleReject(art.id, art.name)}
                        className="btn btn-outline btn-sm"
                        style={{ flex: 1, borderColor: '#EF4444', color: '#EF4444' }}
                      >
                        Request Documents
                      </button>
                      <button
                        onClick={() => handleApprove(art.id, art.name)}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                      >
                        ✓ Approve & Verify
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>✅</div>
                <div style={{ fontWeight: '700', fontSize: '15px' }}>All Artisan Vettings Complete!</div>
                <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Zero backlog in the verification pipeline.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'emergency' && (
          <div className="animate-fade-in">
            <div style={{ background: 'var(--emergency-light)', padding: '12px 16px', borderRadius: '12px', borderLeft: '4px solid var(--emergency)', marginBottom: '16px' }}>
              <div style={{ fontWeight: '700', fontSize: '13px', color: 'var(--emergency-dark)' }}>
                🚨 24/7 Rapid Emergency Response Active
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Real-time tracking of burst pipes, electrical short circuits, and flooding calls in Accra.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeDispatches.map((disp) => (
                <div key={disp.id} className="card" style={{ padding: '16px', borderLeft: '3px solid var(--emergency)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontWeight: '700', fontSize: '14px', color: 'var(--emergency)' }}>{disp.id}</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary-dark)' }}>{disp.status}</span>
                  </div>
                  <div style={{ fontWeight: '600', fontSize: '15px', marginBottom: '4px' }}>{disp.issue}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <div>👤 Customer: {disp.customer} (📍 {disp.location})</div>
                    <div>👨‍🔧 Dispatched Artisan: <strong>{disp.artisan}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
