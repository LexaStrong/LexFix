'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="splash-page">
      <div className="splash-logo">🔧</div>
      <h1 className="splash-title">LexFix</h1>
      <p className="splash-subtitle">We Fix It, You Relax.</p>
      <div className="splash-loader"></div>
    </div>
  );
}
