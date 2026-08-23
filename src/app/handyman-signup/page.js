'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HandymanSignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/business-setup');
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-logo">
        <span className="auth-logo-text">LexFix</span>
        <span className="auth-logo-icon">🔧</span>
      </div>

      <h1 className="auth-title">Create Handyman Account</h1>
      <p className="auth-subtitle">Sign up to start working with LexFix</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Full Name</label>
          <input
            type="text"
            className="input-field"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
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

        <button type="submit" className="btn btn-primary btn-block btn-lg" id="handyman-signup-submit">
          Sign Up
        </button>
      </form>
    </div>
  );
}
