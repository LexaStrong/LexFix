'use client';

import { useRouter } from 'next/navigation';

const docs = [
  { id: 'id-card', name: 'ID Card / Passport', icon: '🪪', desc: 'Government-issued photo ID' },
  { id: 'address', name: 'Proof of Address', icon: '📍', desc: 'Utility bill or bank statement' },
  { id: 'photo', name: 'Profile Photo', icon: '📷', desc: 'Clear, recent photo of yourself' },
];

export default function DocumentsPage() {
  const router = useRouter();

  return (
    <div className="page animate-fade-in" style={{ paddingBottom: '90px' }}>
      <div className="page-header">
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <h1 className="page-header-title">Upload Documents</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="page-content">
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          We need these to verify you
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {docs.map((doc) => (
            <div key={doc.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                flexShrink: 0,
              }}>
                {doc.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', fontSize: '14px' }}>{doc.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{doc.desc}</div>
              </div>
              <button className="btn btn-secondary btn-sm">
                Upload
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed-bottom">
        <button
          className="btn btn-primary btn-block btn-lg"
          onClick={() => router.push('/dashboard')}
          id="docs-submit"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
