'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';
import { IconShieldCheck, IconCheckCircle } from '@/components/ui/Icons';

const paymentMethods = [
  {
    id: 'momo',
    name: 'MTN MoMo & Telecel Cash',
    desc: 'Instant USSD authorization push on your Ghana SIM',
    icon: '📱',
  },
  {
    id: 'card',
    name: 'Debit / Credit Card (Paystack / Hubtel)',
    desc: 'Visa, Mastercard, GH-Link & 3D Secure',
    icon: '💳',
  },
  {
    id: 'cash',
    name: 'Pay Cash to Artisan',
    desc: 'Pay cash upon inspection and satisfactory repair',
    icon: '💵',
  },
];

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToast } = useToast();

  const customAmount = searchParams.get('amount');
  const serviceName = searchParams.get('service') || 'Tap & Plumbing Repair';

  const basePrice = customAmount ? parseInt(customAmount) : 50;
  const serviceCharge = 10;
  const total = basePrice + serviceCharge;

  const [selectedMethod, setSelectedMethod] = useState('momo');
  const [network, setNetwork] = useState('MTN');
  const [momoPhone, setMomoPhone] = useState('024 123 4567');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUssdModal, setShowUssdModal] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);

    if (selectedMethod === 'momo') {
      setShowUssdModal(true);
      setTimeout(() => {
        addToast({
          title: 'USSD Prompt Sent to Phone',
          message: `Check your ${network} phone for authorization prompt.`,
          type: 'info'
        });
      }, 1000);
    } else {
      setTimeout(() => {
        setIsProcessing(false);
        addToast({ title: 'Payment Successful', message: `GHS ${total} paid securely.`, type: 'success' });
        router.push('/review');
      }, 2000);
    }
  };

  const handleAuthorizeUssd = () => {
    setShowUssdModal(false);
    setIsProcessing(false);
    addToast({ title: 'Payment Verified by Hubtel Gateway! ✅', message: `GHS ${total} debited from ${network} MoMo.`, type: 'success' });
    router.push('/review');
  };

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Secure Ghana Checkout</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        {/* Security badge */}
        <div style={{
          background: 'var(--success-light)',
          color: 'var(--success)',
          padding: '10px 14px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontWeight: '600',
          marginBottom: '20px'
        }}>
          <IconShieldCheck size={18} color="var(--success)" />
          <span>FixAm Escrow Guarantee: Artisan is paid only after you approve the job</span>
        </div>

        {/* Order Summary */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Payment Summary
        </h3>
        <div className="booking-summary" style={{ marginBottom: '24px' }}>
          <div className="booking-summary-row">
            <span className="booking-summary-label">{serviceName}</span>
            <span className="booking-summary-value">GHS {basePrice}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label">FixAm Insurance & Guarantee Fee</span>
            <span className="booking-summary-value">GHS {serviceCharge}</span>
          </div>
          <div className="booking-summary-row">
            <span className="booking-summary-label" style={{ fontWeight: '700', fontSize: '15px' }}>Total Amount</span>
            <span className="booking-summary-total">GHS {total}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>
          Select Gateway Option
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`payment-method ${selectedMethod === method.id ? 'selected' : ''}`}
              onClick={() => setSelectedMethod(method.id)}
            >
              <div className="payment-method-icon">{method.icon}</div>
              <div className="payment-method-info">
                <div className="payment-method-name">{method.name}</div>
                <div className="payment-method-desc">{method.desc}</div>
              </div>
              <div className="payment-method-check">
                {selectedMethod === method.id && '✓'}
              </div>
            </div>
          ))}
        </div>

        {/* MoMo Network Selection & Phone Input */}
        {selectedMethod === 'momo' && (
          <div className="card" style={{ padding: '16px', marginBottom: '20px', border: '1.5px solid var(--primary)' }}>
            <label className="input-label" style={{ marginBottom: '8px', display: 'block' }}>
              Select Telco Network
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
              {['MTN', 'Telecel (Vodafone)', 'AirtelTigo (AT)'].map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => setNetwork(net.split(' ')[0])}
                  className={`chip ${network === net.split(' ')[0] ? 'active' : ''}`}
                  style={{
                    fontSize: '11px',
                    padding: '8px 12px',
                    background: network === net.split(' ')[0] ? 'var(--primary)' : 'var(--bg-secondary)',
                    borderColor: 'transparent'
                  }}
                >
                  {net}
                </button>
              ))}
            </div>

            <div className="input-group">
              <label className="input-label">Mobile Money Wallet Number</label>
              <input
                type="tel"
                className="input-field"
                value={momoPhone}
                onChange={(e) => setMomoPhone(e.target.value)}
                placeholder="024 XXX XXXX"
              />
            </div>
          </div>
        )}
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={handlePay}
          disabled={isProcessing}
          id="pay-ghs-btn"
        >
          {isProcessing ? 'Processing Ghana Gateway...' : `Authorize GHS ${total}`}
        </button>
      </div>

      {/* Simulated USSD MoMo Push Prompt Modal */}
      {showUssdModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 2000
        }}>
          <div className="card animate-scale-in" style={{ width: '100%', maxWidth: '340px', padding: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>📲</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '800', marginBottom: '8px' }}>
              {network} MoMo Prompt
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.4' }}>
              Authorize payment of <strong>GHS {total}</strong> to <strong>FixAm Ghana Escrow</strong> on phone <strong>+233 {momoPhone}</strong>.
            </p>
            <div style={{
              background: '#000',
              color: '#00FF66',
              fontFamily: 'monospace',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '13px',
              marginBottom: '16px'
            }}>
              [USSD PUSH]: Enter 4-digit MoMo PIN to confirm
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className="btn btn-ghost"
                onClick={() => setShowUssdModal(false)}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleAuthorizeUssd}
                style={{ flex: 1 }}
              >
                Enter PIN & Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="page" style={{ padding: '40px', textAlign: 'center' }}>Loading payment gateway...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
