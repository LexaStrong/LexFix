'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CompletedPage() {
  const router = useRouter();
  const [rating, setRating] = useState(0);

  return (
    <div className="completed-page">
      <div className="completed-icon">✅</div>

      <h1 className="completed-title">Job Completed!</h1>
      <p className="completed-subtitle">How was your experience?</p>

      {/* Rating Stars */}
      <div className="stars" style={{ marginBottom: '24px' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className={`star ${star <= rating ? 'filled' : ''}`}
            onClick={() => setRating(star)}
            style={{ fontSize: '32px', cursor: 'pointer' }}
          >
            ★
          </span>
        ))}
      </div>

      {/* Comment */}
      <div style={{ width: '100%', maxWidth: '300px', marginBottom: '24px' }}>
        <label className="input-label" style={{ textAlign: 'left', display: 'block', marginBottom: '8px' }}>
          Add a comment (Optional)
        </label>
        <textarea
          className="input-field"
          placeholder="Write your feedback..."
          rows="3"
          style={{ resize: 'none', width: '100%' }}
          id="completed-comment"
        />
      </div>

      <Link
        href="/payment"
        className="btn btn-primary btn-lg"
        style={{ minWidth: '200px' }}
        id="proceed-payment"
      >
        Proceed to Payment →
      </Link>

      <button
        className="btn btn-ghost"
        onClick={() => router.push('/home')}
        style={{ marginTop: '12px' }}
      >
        Skip for now
      </button>
    </div>
  );
}
