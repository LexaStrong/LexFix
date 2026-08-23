'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const slides = [
  {
    icon: '🔧',
    title: 'Reliable Handyman Services at Your Fingertips',
    description: 'Book trusted professionals for all your home repair and maintenance needs across Ghana.',
  },
  {
    icon: '⚡',
    title: 'Fast & Professional Service',
    description: 'Get matched with skilled handymen in minutes. From plumbing to electrical, we\'ve got you covered.',
  },
  {
    icon: '🛡️',
    title: 'Safe, Verified & Trusted',
    description: 'All our professionals are vetted and verified. Pay securely with Mobile Money, card, or cash.',
  },
];

export default function OnboardingPage() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push('/auth/signin');
    }
  };

  const handleSkip = () => {
    router.push('/auth/signin');
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-image" key={current}>
        <div className="onboarding-image-inner animate-scale-in">
          {slides[current].icon}
        </div>
      </div>

      <div className="onboarding-content">
        <h1 className="onboarding-title animate-fade-in-up" key={`title-${current}`}>
          {slides[current].title}
        </h1>
        <p className="onboarding-desc animate-fade-in-up" key={`desc-${current}`}>
          {slides[current].description}
        </p>

        <div className="onboarding-dots">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`onboarding-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>

      <div className="onboarding-actions">
        <button className="btn btn-ghost" onClick={handleSkip} id="onboarding-skip">
          Skip
        </button>
        <button className="btn btn-primary" onClick={handleNext} id="onboarding-next">
          {current === slides.length - 1 ? 'Get Started' : 'Next'}
        </button>
      </div>
    </div>
  );
}
