'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function RolePage() {
  const [selected, setSelected] = useState(null);
  const router = useRouter();
  const { setRole } = useApp();

  const handleContinue = () => {
    if (!selected) return;
    setRole(selected);
    if (selected === 'customer') {
      router.push('/home');
    } else {
      router.push('/handyman-signup');
    }
  };

  return (
    <div className="role-page animate-fade-in">
      <h1 className="role-title">Choose Your Role</h1>
      <p className="role-subtitle">How would you like to use LexFix?</p>

      <div className="role-cards">
        <div
          className={`role-card ${selected === 'customer' ? 'selected' : ''}`}
          onClick={() => setSelected('customer')}
          id="role-customer"
        >
          <div className="role-card-icon">🏠</div>
          <div className="role-card-info">
            <div className="role-card-title">I need a Service</div>
            <div className="role-card-desc">Find and book trusted handymen for your repairs</div>
          </div>
        </div>

        <div
          className={`role-card ${selected === 'handyman' ? 'selected' : ''}`}
          onClick={() => setSelected('handyman')}
          id="role-handyman"
        >
          <div className="role-card-icon">🔧</div>
          <div className="role-card-info">
            <div className="role-card-title">I want to Work</div>
            <div className="role-card-desc">Join as a handyman and earn with your skills</div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
        <button
          className={`btn btn-primary btn-block btn-lg ${!selected ? 'disabled' : ''}`}
          onClick={handleContinue}
          style={{ opacity: selected ? 1 : 0.5 }}
          id="role-continue"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
