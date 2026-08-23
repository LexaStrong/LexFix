'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { IconShare, IconAward, IconCheckCircle } from '@/components/ui/Icons';

export default function ReferralPage() {
  const router = useRouter();
  const { user } = useApp();
  const { addToast } = useToast();
  const [copied, setCopied] = useState(false);

  const referralCode = user?.referralCode || 'AMA-FIX-GH';
  const referralLink = `https://fixam.com.gh/r/${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(referralLink);
    setCopied(true);
    addToast({ title: 'Link Copied!', message: 'Share with friends & neighbors in Accra.', type: 'success' });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Hey! Use my FixAm link to get GHS 15 OFF your first certified handyman repair or emergency fix in Accra:\n${referralLink}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="page" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Referral & Rewards</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Banner */}
        <div className="card" style={{ background: 'var(--primary-gradient)', color: 'white', textAlign: 'center', padding: '24px 16px', marginBottom: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>🎁</div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', marginBottom: '6px' }}>
            Give GHS 15, Get GHS 15
          </h2>
          <p style={{ fontSize: '13px', opacity: 0.9, maxWidth: '280px', margin: '0 auto', lineHeight: '1.5' }}>
            When your neighbor or friend books their first plumbing, electrical, or AC repair on FixAm.
          </p>
        </div>

        {/* Your Referral Code */}
        <div className="card" style={{ padding: '20px', marginBottom: '24px' }}>
          <label className="input-label" style={{ marginBottom: '8px', display: 'block' }}>
            Your Exclusive Referral Link
          </label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg-secondary)',
            padding: '10px 14px',
            borderRadius: '12px',
            gap: '8px',
            marginBottom: '14px'
          }}>
            <input
              type="text"
              readOnly
              value={referralLink}
              style={{ flex: 1, fontSize: '13px', color: 'var(--text-primary)', fontWeight: '600' }}
            />
            <button
              onClick={handleCopy}
              className="btn btn-secondary btn-sm"
              style={{ whiteSpace: 'nowrap' }}
            >
              {copied ? '✓ Copied' : 'Copy Link'}
            </button>
          </div>

          <button
            onClick={handleWhatsAppShare}
            className="btn btn-block"
            style={{
              background: '#25D366',
              color: 'white',
              fontFamily: 'var(--font-heading)',
              fontWeight: '700',
              padding: '14px',
              borderRadius: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>💬</span> Share to WhatsApp
          </button>
        </div>

        {/* Stats */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Your Referral Rewards
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
          <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: '800', color: 'var(--primary-dark)' }}>
              3
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Friends Joined</div>
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '16px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: '800', color: 'var(--success)' }}>
              GHS 45
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Credit Earned</div>
          </div>
        </div>

        {/* How it works */}
        <div className="card" style={{ padding: '16px' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>
            How Rewards Work
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span style={{ fontWeight: '700', color: 'var(--primary)' }}>1.</span>
              <span>Send your invite link to friends via WhatsApp or SMS.</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span style={{ fontWeight: '700', color: 'var(--primary)' }}>2.</span>
              <span>They receive GHS 15 instant credit on their first booking.</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span style={{ fontWeight: '700', color: 'var(--primary)' }}>3.</span>
              <span>Once the job is completed, GHS 15 is credited straight to your FixAm MoMo wallet!</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
