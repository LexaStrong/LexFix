'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { emergencies } from '@/data/emergencies';

export default function EmergencyPage() {
  const router = useRouter();

  const handleEmergencyRequest = (item) => {
    router.push(`/book/emergency-${item.id}?type=emergency`);
  };

  return (
    <div className="page">
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()} id="emergency-back">
          ←
        </button>
        <h1 className="page-header-title">🚨 Emergency Repair</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Emergency notice */}
        <div style={{
          background: 'var(--emergency-light)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          marginBottom: '24px',
          borderLeft: '4px solid var(--emergency)',
        }}>
          <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--emergency-dark)', marginBottom: '4px' }}>
            ⚡ 24/7 Emergency Service
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Our emergency team responds within 30 minutes. You&apos;ll be matched with the nearest available professional.
          </div>
        </div>

        {/* Emergency call button */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <button
            className="btn btn-emergency btn-lg"
            style={{ fontSize: '18px', padding: '18px 40px' }}
            id="emergency-call"
          >
            📞 Call Emergency: 0800-LEXFIX
          </button>
        </div>

        {/* Emergency Categories */}
        {emergencies.map((category, catIndex) => (
          <div
            key={category.id}
            className="emergency-category"
            style={{ animationDelay: `${catIndex * 100}ms` }}
          >
            <div className="emergency-category-header">
              <div className="emergency-category-icon" style={{ background: `${category.color}15` }}>
                {category.emoji}
              </div>
              <h2 className="emergency-category-title">{category.category}</h2>
            </div>

            {category.items.map((item) => (
              <div
                key={item.id}
                className="emergency-item"
                onClick={() => handleEmergencyRequest(item)}
              >
                <div className="emergency-item-info">
                  <div className="emergency-item-name">
                    {item.urgency === 'critical' && '🔴 '}
                    {item.urgency === 'high' && '🟠 '}
                    {item.urgency === 'medium' && '🟡 '}
                    {item.name}
                  </div>
                  <div className="emergency-item-desc">{item.description}</div>
                </div>
                <button className="emergency-item-action">
                  Request →
                </button>
              </div>
            ))}
          </div>
        ))}

        <div style={{ height: '20px' }}></div>
      </div>

      <BottomNav />
    </div>
  );
}
