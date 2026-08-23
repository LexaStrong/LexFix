'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUpPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const router = useRouter();

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    router.push('/auth/role');
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-logo">
        <span className="auth-logo-text">LexFix</span>
        <span className="auth-logo-icon">⚡</span>
      </div>

      <h1 className="auth-title">Create Account</h1>
      <p className="auth-subtitle">Sign up to get started with LexFix</p>

      <form className="auth-form" onSubmit={handleSignUp}>
        <div className="input-group">
          <label className="input-label">Full Name</label>
          <input
            type="text"
            className="input-field"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            id="signup-name"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Email</label>
          <input
            type="email"
            className="input-field"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            id="signup-email"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Phone Number</label>
          <input
            type="tel"
            className="input-field"
            placeholder="0XX XXX XXXX"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            id="signup-phone"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="Create a password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            id="signup-password"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Confirm Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={(e) => update('confirmPassword', e.target.value)}
            id="signup-confirm-password"
          />
        </div>

        <div
          className="checkbox-group"
          onClick={() => update('agreeTerms', !form.agreeTerms)}
        >
          <div className={`checkbox ${form.agreeTerms ? 'checked' : ''}`}>
            {form.agreeTerms && '✓'}
          </div>
          <span className="checkbox-label">
            I agree to <a href="#">Terms & Conditions</a>
          </span>
        </div>

        <button type="submit" className="btn btn-primary btn-block btn-lg" id="signup-submit">
          Sign Up
        </button>
      </form>

      <div className="auth-footer" style={{ marginTop: '24px' }}>
        Already have an account?{' '}
        <Link href="/auth/signin">Sign In</Link>
      </div>
    </div>
  );
}
