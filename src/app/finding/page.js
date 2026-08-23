'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const steps = [
  { text: 'Checking availability...', icon: '🔍' },
  { text: 'Matching skills...', icon: '⚡' },
  { text: 'Calculating ETA...', icon: '📍' },
];

export default function FindingPage() {
  const router = useRouter();
  const [completedSteps, setCompletedSteps] = useState(0);

  useEffect(() => {
    const timers = steps.map((_, i) =>
      setTimeout(() => {
        setCompletedSteps(i + 1);
      }, (i + 1) * 1200)
    );

    const redirectTimer = setTimeout(() => {
      router.push('/assigned');
    }, (steps.length + 1) * 1200);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="finding-page">
      <div className="finding-animation">
        🔧
      </div>

      <h1 className="finding-title">Finding best handyman for you...</h1>

      <div className="finding-steps">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`finding-step ${i < completedSteps ? 'done' : ''}`}
            style={{ animation: i < completedSteps ? 'fadeInUp 0.3s ease-out' : 'none' }}
          >
            <span className="finding-step-icon">
              {i < completedSteps ? '✅' : step.icon}
            </span>
            <span>{step.text}</span>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '32px', fontSize: '14px', color: 'var(--text-tertiary)' }}>
        Please wait...
      </p>
    </div>
  );
}
