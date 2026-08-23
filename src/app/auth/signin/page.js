'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/components/ui/Toast';

export default function SignInPage() {
  const [authMode, setAuthMode] = useState('phone'); // 'phone' or 'email'
  const [phone, setPhone] = useState('024 123 4567');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const router = useRouter();
  const { addToast } = useToast();

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone) {
      addToast({ title: 'Enter Phone Number', message: 'Please provide your Ghana phone number.', type: 'warning' });
      return;
    }
    setOtpStep(true);
    setOtpCode('5821'); // Auto-fill realistic simulation
    addToast({
      title: 'SMS OTP Code Dispatched 📱',
      message: 'FixAm verification code sent to +233 ' + phone + ' (Code: 5821)',
      type: 'info'
    });
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      addToast({ title: 'Invalid Code', message: 'Enter the 4-digit SMS OTP code.', type: 'warning' });
      return;
    }
    addToast({ title: 'Authenticated Successfully!', message: 'Akwaaba! Welcome back to FixAm.', type: 'success' });
    router.push('/home');
  };

  const handleEmailSignIn = (e) => {
    e.preventDefault();
    addToast({ title: 'Signed In', message: 'Welcome back!', type: 'success' });
    router.push('/home');
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-logo">
        <span className="auth-logo-text">FixAm</span>
        <span className="auth-logo-icon">⚡</span>
      </div>

      <h1 className="auth-title">Akwaaba! Welcome Back</h1>
      <p className="auth-subtitle">Sign in to book certified artisans across Ghana</p>

      {/* Auth Mode Toggle */}
      <div className="tabs" style={{ marginBottom: '20px' }}>
        <button
          className={`tab ${authMode === 'phone' ? 'active' : ''}`}
          onClick={() => { setAuthMode('phone'); setOtpStep(false); }}
        >
          📱 Ghana Phone / OTP
        </button>
        <button
          className={`tab ${authMode === 'email' ? 'active' : ''}`}
          onClick={() => { setAuthMode('email'); setOtpStep(false); }}
        >
          📧 Email / Password
        </button>
      </div>

      {authMode === 'phone' ? (
        !otpStep ? (
          <form className="auth-form" onSubmit={handleSendOtp}>
            <div className="input-group">
              <label className="input-label">Ghana Mobile Number</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{
                  padding: '14px 12px',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: '700',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  🇬🇭 +233
                </span>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="024 XXX XXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  id="signin-phone"
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Supports: MTN, Telecel, AT</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" id="send-otp-btn">
              Get SMS Verification Code →
            </button>
          </form>
        ) : (
          <form className="auth-form animate-fade-in" onSubmit={handleVerifyOtp}>
            <div className="card" style={{ background: 'var(--primary-lighter)', textAlign: 'center', padding: '16px', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Verification code sent to <strong>+233 {phone}</strong>
              </span>
            </div>

            <div className="input-group">
              <label className="input-label">Enter 4-Digit OTP Code</label>
              <input
                type="text"
                maxLength={4}
                className="input-field"
                style={{ textAlign: 'center', fontSize: '24px', letterSpacing: '8px', fontWeight: '800' }}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                autoFocus
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" id="verify-otp-btn">
              Verify & Log In
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setOtpStep(false)}
            >
              Change Phone Number
            </button>
          </form>
        )
      ) : (
        <form className="auth-form" onSubmit={handleEmailSignIn}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="e.g. ama@fixam.com.gh"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">
            Sign In
          </button>
        </form>
      )}

      <div className="auth-divider">
        <div className="auth-divider-line"></div>
        <span className="auth-divider-text">Or continue with</span>
        <div className="auth-divider-line"></div>
      </div>

      <div className="auth-social">
        <button className="auth-social-btn" onClick={() => router.push('/home')}>🔍 Google</button>
        <button className="auth-social-btn" onClick={() => router.push('/home')}>📘 Facebook</button>
      </div>

      <div className="auth-footer" style={{ marginTop: '24px' }}>
        Don&apos;t have an account?{' '}
        <Link href="/auth/signup">Sign Up</Link>
      </div>
    </div>
  );
}
