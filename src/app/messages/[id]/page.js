'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { getProviderById } from '@/data/providers';
import { IconSend, IconCamera, IconMic, IconPhone, IconShieldCheck } from '@/components/ui/Icons';
import { useToast } from '@/components/ui/Toast';

export default function ChatDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { chats, sendMessage } = useApp();
  const { addToast } = useToast();
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const provider = getProviderById(id);
  const currentMessages = chats[id] || [
    { id: 'init', sender: 'provider', text: `Hello! I am ${provider.name}. How can I assist you with your repair today?`, time: 'Just now' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(id, { text: inputText });
    setInputText('');
  };

  const handleSendPhoto = () => {
    sendMessage(id, {
      text: '📷 [Photo Attached: Inspection area in East Legon residence]',
      isPhoto: true
    });
    addToast({ title: 'Photo Uploaded', message: 'Handyman can now inspect the issue.', type: 'success' });
  };

  const handleVoiceRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      addToast({ title: 'Recording Voice Note...', message: 'Speak clearly into your microphone.', type: 'info' });
      setTimeout(() => {
        setIsRecording(false);
        sendMessage(id, {
          text: '🎤 Voice Note (0:14s)',
          isVoice: true
        });
        addToast({ title: 'Voice Note Sent', message: 'Audio sent to artisan.', type: 'success' });
      }, 2500);
    }
  };

  return (
    <div className="page" style={{ paddingBottom: '80px', display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div className="page-header" style={{ borderBottom: '1px solid var(--border)' }}>
        <button className="page-header-back" onClick={() => router.back()}>←</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, marginLeft: '8px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            color: 'white',
            position: 'relative'
          }}>
            👨‍🔧
            <span style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#10B981',
              border: '2px solid white'
            }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '15px' }}>{provider.name}</span>
              <IconShieldCheck size={16} color="var(--primary-dark)" />
            </div>
            <span style={{ fontSize: '11px', color: '#10B981', fontWeight: '600' }}>● Online · Active Now</span>
          </div>
        </div>
        <a href={`tel:${provider.phone || '0241234567'}`} className="btn btn-icon" style={{ background: 'var(--bg-secondary)', color: 'var(--primary-dark)' }}>
          <IconPhone size={18} />
        </a>
      </div>

      {/* Verification & ETA pill banner */}
      <div style={{
        background: 'var(--primary-lighter)',
        padding: '8px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '12px',
        borderBottom: '1px solid var(--border-light)'
      }}>
        <span>🛡️ <strong>{provider.tierLabel || 'Vetted Artisan'}</strong></span>
        <span style={{ color: 'var(--primary-dark)', fontWeight: '600' }}>ETA: ~15 mins</span>
      </div>

      {/* Messages Feed */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ textAlign: 'center', margin: '8px 0' }}>
          <span style={{ fontSize: '11px', background: 'var(--bg-secondary)', padding: '4px 12px', borderRadius: '100px', color: 'var(--text-tertiary)' }}>
            Messages are end-to-end secured by LexFix Guarantee
          </span>
        </div>

        {currentMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          if (msg.type === 'quote_card') {
            return (
              <div key={msg.id} style={{
                background: 'var(--surface)',
                border: '2px solid var(--primary)',
                borderRadius: '16px',
                padding: '16px',
                margin: '8px 0',
                boxShadow: 'var(--shadow-warm)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary-dark)', textTransform: 'uppercase' }}>
                    📝 Direct Job Quote
                  </span>
                  <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-primary)' }}>
                    GHS {msg.amount}
                  </span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{msg.title}</div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  Includes inspection, labor, standard plumbing parts & 30-day LexFix warranty.
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link
                    href={`/payment?amount=${msg.amount}&service=${encodeURIComponent(msg.title)}`}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    Accept & Pay GHS {msg.amount}
                  </Link>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => addToast({ title: 'Counter-Offer Sent', message: 'You requested a price review.', type: 'info' })}
                  >
                    Counter
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              style={{
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: isUser ? 'flex-end' : 'flex-start'
              }}
            >
              <div
                style={{
                  background: isUser ? 'var(--primary)' : 'var(--surface)',
                  color: isUser ? '#FFFFFF' : 'var(--text-primary)',
                  padding: '12px 16px',
                  borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  fontSize: '14px',
                  boxShadow: 'var(--shadow-sm)',
                  lineHeight: '1.4'
                }}
              >
                {msg.text}
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '4px', padding: '0 4px' }}>
                {msg.time}
              </span>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 'var(--max-width)',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: 100
      }}>
        <button
          type="button"
          className="btn btn-icon"
          onClick={handleSendPhoto}
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
          title="Upload photo of issue"
        >
          <IconCamera size={20} />
        </button>

        <button
          type="button"
          className="btn btn-icon"
          onClick={handleVoiceRecord}
          style={{
            background: isRecording ? 'var(--emergency)' : 'var(--bg-secondary)',
            color: isRecording ? 'white' : 'var(--text-secondary)',
            animation: isRecording ? 'pulse 1s infinite' : 'none'
          }}
          title="Record voice note"
        >
          <IconMic size={20} />
        </button>

        <form onSubmit={handleSend} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="text"
            className="input-field"
            placeholder={isRecording ? "Recording voice note..." : "Type message in English or Twi..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            style={{ borderRadius: '24px', padding: '10px 16px', fontSize: '14px' }}
            disabled={isRecording}
          />
          <button
            type="submit"
            className="btn btn-primary btn-icon"
            style={{ borderRadius: '50%', flexShrink: 0 }}
          >
            <IconSend size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
