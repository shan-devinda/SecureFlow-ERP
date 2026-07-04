'use client';
import { useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import { mockNotifications } from '@/lib/mockData';
import { Bell, CheckCheck, AlertTriangle, Info, CheckCircle, X, Settings } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;
  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const dismiss = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const notifIcon = (type: string) => {
    if (type === 'error') return <AlertTriangle size={18} color="#EF4444" />;
    if (type === 'warning') return <AlertTriangle size={18} color="#F59E0B" />;
    if (type === 'success') return <CheckCircle size={18} color="#10B981" />;
    return <Info size={18} color="#06B6D4" />;
  };
  const notifBg = (type: string) => {
    if (type === 'error') return 'rgba(239,68,68,0.1)';
    if (type === 'warning') return 'rgba(245,158,11,0.1)';
    if (type === 'success') return 'rgba(16,185,129,0.1)';
    return 'rgba(6,182,212,0.1)';
  };

  return (
    <div>
      <Topbar title="Notifications" subtitle="All system alerts, events, and messages" />
      <div className="page-container">

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div className="tabs">
            <div className={`tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All ({notifications.length})</div>
            <div className={`tab ${filter === 'unread' ? 'active' : ''}`} onClick={() => setFilter('unread')}>
              Unread ({notifications.filter(n => !n.read).length})
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={markAllRead}><CheckCheck size={14} /> Mark All Read</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon"><Bell size={28} /></div>
              <p>No {filter === 'unread' ? 'unread ' : ''}notifications</p>
            </div>
          )}
          {filtered.map(n => (
            <div key={n.id} className="card" style={{ padding: '16px 20px', cursor: 'pointer', background: n.read ? 'var(--bg-card)' : `${notifBg(n.type)}`, borderLeft: `3px solid ${n.type === 'error' ? '#EF4444' : n.type === 'warning' ? '#F59E0B' : n.type === 'success' ? '#10B981' : '#06B6D4'}` }} onClick={() => markRead(n.id)}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: notifBg(n.type), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {notifIcon(n.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{ fontSize: 14, fontWeight: n.read ? 500 : 700, color: 'var(--text-primary)' }}>{n.title}</div>
                    {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-blue)' }} />}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{n.message}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{n.time}</div>
                </div>
                <button onClick={e => { e.stopPropagation(); dismiss(n.id); }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4, borderRadius: 4, transition: 'all 0.15s', flexShrink: 0 }}
                  onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-red)'}
                  onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'}
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Notification Preferences */}
        <div className="card" style={{ marginTop: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Settings size={18} color="var(--text-secondary)" />
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Notification Preferences</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Ticket Updates', desc: 'When a ticket is assigned, updated, or resolved', email: true, sms: false, push: true, inapp: true },
              { label: 'Security Alerts', desc: 'Critical security incidents and threats', email: true, sms: true, push: true, inapp: true },
              { label: 'License Expiry', desc: '30 and 7-day warnings for expiring licenses', email: true, sms: false, push: true, inapp: true },
              { label: 'Asset Assignment', desc: 'When an asset is assigned to you', email: true, sms: false, push: false, inapp: true },
              { label: 'Purchase Approvals', desc: 'When a purchase request needs your approval', email: true, sms: false, push: true, inapp: true },
              { label: 'System Maintenance', desc: 'Scheduled downtime and maintenance windows', email: true, sms: true, push: true, inapp: true },
            ].map((pref, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{pref.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{pref.desc}</div>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  {[['Email', pref.email], ['SMS', pref.sms], ['Push', pref.push], ['In-App', pref.inapp]].map(([ch, on]) => (
                    <label key={ch as string} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                      <div style={{ width: 36, height: 20, borderRadius: 10, background: on ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)', position: 'relative', transition: 'background 0.2s', cursor: 'pointer' }}>
                        <div style={{ position: 'absolute', width: 14, height: 14, borderRadius: '50%', background: 'white', top: 3, left: on ? 18 : 3, transition: 'left 0.2s' }} />
                      </div>
                      <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{ch}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button className="btn btn-primary">Save Preferences</button>
          </div>
        </div>
      </div>
    </div>
  );
}
