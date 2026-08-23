'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ReviewPage() {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      router.push('/home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="completed-page">
        <div className="thankyou-icon">🎉</div>
        <h1 className="completed-title">Thank You!</h1>
        <p className="completed-subtitle">Your payment was successful.</p>
        <p style={{ fontSize: '14px', color: 'var(--text-tertiary)', marginTop: '8px' }}>
          Redirecting to home...
        </p>
      </div>
    );
  }

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>
          ←
        </button>
        <h1 className="page-header-title">Rate & Review</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content" style={{ textAlign: 'center' }}>
        <div className="thankyou-icon" style={{ marginTop: '20px' }}>🎉</div>

        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: '800', marginBottom: '8px' }}>
          Thank You!
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Your payment was successful.
        </p>

        {/* Rate Handyman */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>
          Rate Handyman
        </h3>

        <div className="stars" style={{ justifyContent: 'center', marginBottom: '24px' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              className={`star ${star <= rating ? 'filled' : ''}`}
              onClick={() => setRating(star)}
              style={{ fontSize: '36px', cursor: 'pointer' }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Review */}
        <div style={{ textAlign: 'left' }}>
          <label className="input-label" style={{ marginBottom: '8px', display: 'block' }}>
            Share your experience
          </label>
          <textarea
            className="input-field"
            placeholder="Write your review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows="4"
            style={{ resize: 'none' }}
            id="review-text"
          />
        </div>
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={handleSubmit}
          id="submit-review"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}
