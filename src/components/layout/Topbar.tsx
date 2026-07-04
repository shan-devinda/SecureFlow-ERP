'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { mockNotifications } from '@/lib/mockData';
import { Bell, Search, ChevronDown, X, CheckCheck, AlertTriangle, Info, CheckCircle } from 'lucide-react';

export default function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const { user, switchRole } = useAuth();
  const router = useRouter();
  const [showNotif, setShowNotif] = useState(false);
  const [showRoleSwitch, setShowRoleSwitch] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const notifRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) setShowRoleSwitch(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const notifIcon = (type: string) => {
    if (type === 'error') return <AlertTriangle size={14} color="var(--accent-red)" />;
    if (type === 'warning') return <AlertTriangle size={14} color="var(--accent-yellow)" />;
    if (type === 'success') return <CheckCircle size={14} color="var(--accent-green)" />;
    return <Info size={14} color="var(--accent-cyan)" />;
  };

  const ROLES = [
    { id: 'admin', label: 'System Administrator' },
    { id: 'manager', label: 'IT Manager' },
    { id: 'helpdesk', label: 'Help Desk Engineer' },
    { id: 'network', label: 'Network Administrator' },
    { id: 'security', label: 'Security Analyst' },
    { id: 'asset', label: 'Asset Manager' },
    { id: 'employee', label: 'Employee' },
  ] as const;

  return (
    <div className="topbar">
      <div>
        <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>}
      </div>

      <div className="topbar-search">
        <Search size={14} className="search-icon" />
        <input type="text" placeholder="Search anything..." />
      </div>

      <div className="topbar-actions">
        {/* Role switcher */}
        <div ref={roleRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setShowRoleSwitch(!showRoleSwitch)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.25)', borderRadius: 8, color: 'var(--accent-blue)', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
          >
            Demo Role
            <ChevronDown size={12} />
          </button>
          {showRoleSwitch && (
            <div style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 12, boxShadow: '0 16px 48px rgba(0,0,0,0.4)', zIndex: 200, overflow: 'hidden', minWidth: 220, animation: 'slideDown 0.15s ease' }}>
              <div style={{ padding: '10px 14px', fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid var(--border-color)' }}>Switch Role (Demo)</div>
              {ROLES.map(r => (
                <div
                  key={r.id}
                  onClick={() => { switchRole(r.id); setShowRoleSwitch(false); }}
                  style={{ padding: '10px 14px', fontSize: 13, color: user?.role === r.id ? 'var(--accent-blue)' : 'var(--text-secondary)', cursor: 'pointer', background: user?.role === r.id ? 'rgba(37,99,235,0.08)' : 'none', fontWeight: user?.role === r.id ? 600 : 400, transition: 'background 0.15s' }}
                  onMouseEnter={e => { if (user?.role !== r.id) (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)'; }}
                  onMouseLeave={e => { if (user?.role !== r.id) (e.currentTarget as HTMLDivElement).style.background = 'none'; }}
                >
                  {user?.role === r.id ? '✓ ' : ''}{r.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={() => setShowNotif(!showNotif)}>
            <Bell size={16} />
            {unreadCount > 0 && <span className="notif-dot" />}
          </button>

          {showNotif && (
            <div className="notif-dropdown">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  Notifications {unreadCount > 0 && <span style={{ background: 'var(--accent-red)', color: 'white', borderRadius: 10, padding: '1px 6px', fontSize: 10.5, marginLeft: 6 }}>{unreadCount}</span>}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: 'var(--accent-blue)', cursor: 'pointer', fontSize: 12 }}><CheckCheck size={14} /></button>
                  <button onClick={() => setShowNotif(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={14} /></button>
                </div>
              </div>
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {notifications.map(n => (
                  <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`} onClick={() => setNotifications(prev => prev.map(notif => notif.id === n.id ? { ...notif, read: true } : notif))}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <div style={{ marginTop: 1 }}>{notifIcon(n.type)}</div>
                      <div style={{ flex: 1 }}>
                        <div className="notif-item-title">{n.title}</div>
                        <div className="notif-item-msg">{n.message}</div>
                        <div className="notif-item-time">{n.time}</div>
                      </div>
                      {!n.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-blue)', flexShrink: 0, marginTop: 5 }} />}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
                <button onClick={() => { router.push('/notifications'); setShowNotif(false); }} style={{ background: 'none', border: 'none', color: 'var(--accent-blue)', cursor: 'pointer', fontSize: 12.5, fontWeight: 600 }}>
                  View all notifications →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        {user && (
          <div className="avatar" style={{ cursor: 'pointer' }} onClick={() => router.push('/settings')}>
            {user.avatar}
          </div>
        )}
      </div>
    </div>
  );
}
