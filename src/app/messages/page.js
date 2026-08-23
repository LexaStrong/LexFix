'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { useApp } from '@/context/AppContext';
import { IconShieldCheck, IconPhone } from '@/components/ui/Icons';

export default function MessagesPage() {
  const router = useRouter();
  const { chats } = useApp();

  const conversationList = [
    {
      id: 'james-mensah',
      name: 'James Mensah',
      trade: 'Master Plumber',
      lastMessage: chats['james-mensah']?.[chats['james-mensah']?.length - 1]?.text || 'I will be there in 15 minutes with the fittings.',
      time: '10:09 AM',
      unread: 1,
      avatar: '👨‍🔧',
      online: true,
      verified: true
    },
    {
      id: 'kwame-asante',
      name: 'Kwame Asante',
      trade: 'Licensed Electrician',
      lastMessage: chats['kwame-asante']?.[chats['kwame-asante']?.length - 1]?.text || 'Great work Kwame, the lights transitioned smoothly.',
      time: 'Yesterday',
      unread: 0,
      avatar: '⚡',
      online: false,
      verified: true
    },
    {
      id: 'support',
      name: 'FixAm Ghana Support Team',
      trade: '24/7 Accra Dispatcher',
      lastMessage: 'How is your experience with our emergency repair artisan?',
      time: '2 days ago',
      unread: 0,
      avatar: '🇬🇭',
      online: true,
      verified: true
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div style={{ width: '40px' }}></div>
        <h1 className="page-header-title">Messages & Chats</h1>
        <div style={{ width: '40px' }}></div>
      </div>

      <div style={{ padding: '0' }}>
        {conversationList.map((conv, index) => (
          <Link
            key={conv.id}
            href={`/messages/${conv.id}`}
            className="message-item animate-fade-in-up"
            style={{ animationDelay: `${index * 80}ms`, display: 'flex', textDecoration: 'none' }}
          >
            <div className="message-avatar" style={{ position: 'relative' }}>
              {conv.avatar}
              {conv.online && (
                <span style={{
                  position: 'absolute',
                  bottom: '2px',
                  right: '2px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#10B981',
                  border: '2px solid white'
                }} />
              )}
            </div>
            <div className="message-info">
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span className="message-name">{conv.name}</span>
                {conv.verified && <IconShieldCheck size={14} color="var(--primary-dark)" />}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--primary-dark)', fontWeight: '600' }}>
                {conv.trade}
              </div>
              <div className="message-preview">{conv.lastMessage}</div>
            </div>
            <div className="message-meta">
              <span className="message-time">{conv.time}</span>
              {conv.unread > 0 && (
                <span className="message-badge">{conv.unread}</span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
