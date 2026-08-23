'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { IconShieldCheck, IconRepeat, IconCheckCircle } from '@/components/ui/Icons';

const plans = [
  {
    id: 'ac-care',
    title: 'LexFix AC Care Plan',
    emoji: '❄️',
    frequency: 'Every 3 Months',
    price: 180,
    features: [
      'Deep chemical coil cleaning',
      'Gas pressure check & top-up',
      'Drain pipe flushing to prevent indoor leaks',
      'Priority emergency AC breakdown response'
    ],
    recommended: true
  },
  {
    id: 'gen-solar',
    title: 'Generator & Solar Routine Check',
    emoji: '⚙️',
    frequency: 'Every 2 Months',
    price: 250,
    features: [
      'Oil, spark plug & fuel filter change',
      'Solar battery bank voltage balance check',
      'Inverter load capacity & changeover test',
      'Zero sudden blackout guarantee'
    ],
    recommended: false
  },
  {
    id: 'home-care',
    title: 'Complete Home Plumbing & Roof Guard',
    emoji: '🏠',
    frequency: 'Twice a Year',
    price: 320,
    features: [
      'Overhead water tank sanitization & leak scan',
      'Borehole booster pump servicing',
      'Rain gutter clearing before rainy season',
      'Comprehensive faucet and drain seal audit'
    ],
    recommended: false
  }
];

export default function SubscriptionsPage() {
  const router = useRouter();
  const { subscriptions, setSubscriptions } = useApp();
  const { addToast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState(plans[0].id);

  const handleSubscribe = (plan) => {
    setSubscriptions(prev => [
      ...prev,
      {
        id: `sub-${Date.now()}`,
        title: plan.title,
        tier: 'Active Protection',
        frequency: plan.frequency,
        price: plan.price,
        nextScheduled: 'Next Month, 15th',
        status: 'active',
        icon: plan.emoji
      }
    ]);
    addToast({
      title: 'LexFix Care Plan Activated!',
      message: `Your ${plan.title} routine maintenance is now scheduled.`,
      type: 'success'
    });
    router.push('/home');
  };

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">LexFix Care Subscriptions</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <div className="card" style={{ background: 'var(--primary-gradient)', color: 'white', marginBottom: '20px', padding: '20px' }}>
          <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.2)', padding: '3px 10px', borderRadius: '100px', fontWeight: '700' }}>
            PREVENTIVE HOME CARE
          </span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '800', marginTop: '8px', marginBottom: '4px' }}>
            Never Wait for Things to Break
          </h2>
          <p style={{ fontSize: '12px', opacity: 0.9, lineHeight: '1.4' }}>
            Automated, scheduled maintenance for ACs, generators, solar, and water tanks across Ghana. Certified artisans arrive on your calendar schedule.
          </p>
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '14px' }}>
          Available Protection Plans
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`card ${selectedPlan === plan.id ? 'card-elevated' : ''}`}
              style={{
                border: selectedPlan === plan.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                padding: '20px',
                position: 'relative'
              }}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.recommended && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '16px',
                  background: 'var(--primary)',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: '800',
                  padding: '3px 10px',
                  borderRadius: '100px',
                  textTransform: 'uppercase'
                }}>
                  Most Popular in Accra
                </span>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ fontSize: '28px' }}>{plan.emoji}</div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700' }}>{plan.title}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--primary-dark)', fontWeight: '600' }}>{plan.frequency}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>
                    GHS {plan.price}
                  </div>
                  <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>per service</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                {plan.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <IconCheckCircle size={15} color="var(--success)" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <button
                className="btn btn-primary btn-block"
                onClick={() => handleSubscribe(plan)}
              >
                Activate Subscription — GHS {plan.price}
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
