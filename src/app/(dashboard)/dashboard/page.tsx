'use client';
import { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import Topbar from '@/components/layout/Topbar';
import {
  mockDashboardStats, mockTicketTrend, mockSecurityTrend, mockAnnouncements
} from '@/lib/mockData';
import {
  Ticket, Package, Users, Shield, AlertTriangle, Key,
  Server, Wifi, TrendingUp, TrendingDown, ArrowRight,
  CheckCircle, Clock, XCircle, Activity
} from 'lucide-react';
import { getDashboardStats, getAssetDistribution, getRecentTickets, getRecentSecurityIncidents } from '@/app/actions/dashboardActions';

// Colors for Asset Distribution pie chart based on mock data palette
const ASSET_COLORS = ['#2563EB', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];

const STATUS_COLORS: Record<string, string> = {
  'New': '#2563EB',
  'Assigned': '#8B5CF6',
  'In Progress': '#F59E0B',
  'Waiting': '#64748B',
  'Resolved': '#10B981',
  'Closed': '#374151',
};

const PRIORITY_BADGE: Record<string, string> = {
  'Critical': 'badge-critical',
  'High': 'badge-high',
  'Medium': 'badge-medium',
  'Low': 'badge-low',
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; color: string; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, padding: '10px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-primary)', marginBottom: 2 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
            <span style={{ color: 'var(--text-muted)' }}>{p.name}:</span>
            <span style={{ fontWeight: 700 }}>{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const { user } = useAuth();
  
  const [stats, setStats] = useState<any[]>([]);
  const [assetDist, setAssetDist] = useState<any[]>([]);
  const [recentTickets, setRecentTickets] = useState<any[]>([]);
  const [recentIncidents, setRecentIncidents] = useState<any[]>([]);

  import('react').then((React) => {
    React.useEffect(() => {
      Promise.all([
        getDashboardStats(),
        getAssetDistribution(),
        getRecentTickets(),
        getRecentSecurityIncidents()
      ]).then(([s, a, t, i]) => {
        setStats(s);
        setAssetDist(a.map((item, index) => ({ ...item, color: ASSET_COLORS[index % ASSET_COLORS.length] })));
        setRecentTickets(t);
        setRecentIncidents(i);
      });
    }, []);
  });

  return (
    <div>
      <Topbar title="Dashboard" subtitle={`Welcome back, ${user?.name?.split(' ')[0] || 'User'}`} />
      <div className="page-container">

        {/* Stat cards */}
        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((card, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': card.color } as React.CSSProperties}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div className="stat-icon-wrap" style={{ background: card.bg }}>
                  <span style={{ color: card.color }}>{card.icon}</span>
                </div>
                <span className={`stat-change ${card.up ? 'up' : 'down'}`}>
                  {card.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {card.trend}
                </span>
              </div>
              <div>
                <div className="stat-value">{card.value}</div>
                <div className="stat-label">{card.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          {/* Ticket Trend */}
          <div className="chart-card">
            <div className="chart-title">Ticket Trend</div>
            <div className="chart-subtitle">Monthly open vs closed tickets</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={mockTicketTrend}>
                <defs>
                  <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="closedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Area type="monotone" dataKey="open" name="Open" stroke="#2563EB" fill="url(#openGrad)" strokeWidth={2} dot={{ fill: '#2563EB', strokeWidth: 0, r: 3 }} />
                <Area type="monotone" dataKey="closed" name="Closed" stroke="#10B981" fill="url(#closedGrad)" strokeWidth={2} dot={{ fill: '#10B981', strokeWidth: 0, r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Asset Distribution */}
          <div className="chart-card">
            <div className="chart-title">Asset Distribution</div>
            <div className="chart-subtitle">Total assets by category ({stats.find(s => s.label === 'Total Assets')?.value || 0})</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <ResponsiveContainer width={180} height={200}>
                <PieChart>
                  <Pie data={assetDist} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {assetDist.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {assetDist.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 12, color: 'var(--text-secondary)' }}>{d.name}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>{d.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security Trend + Recent Activity row */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          {/* Security trend */}
          <div className="chart-card">
            <div className="chart-title">Security Overview</div>
            <div className="chart-subtitle">Incidents & vulnerabilities per month</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={mockSecurityTrend} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Bar dataKey="incidents" name="Incidents" fill="#EF4444" radius={[3, 3, 0, 0]} />
                <Bar dataKey="vulnerabilities" name="Vulnerabilities" fill="#F59E0B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Security Incidents */}
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Recent Security Incidents</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Latest threats and alerts</div>
              </div>
              <a href="/security" style={{ fontSize: 12, color: 'var(--accent-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View all <ArrowRight size={12} /></a>
            </div>
            {recentIncidents.map(inc => (
              <div key={inc.id} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: inc.severity === 'Critical' ? 'rgba(239,68,68,0.15)' : inc.severity === 'High' ? 'rgba(245,158,11,0.15)' : 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <AlertTriangle size={16} color={inc.severity === 'Critical' ? '#EF4444' : inc.severity === 'High' ? '#F59E0B' : '#2563EB'} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{inc.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{inc.affected} • {inc.status}</div>
                </div>
                <span className={`badge badge-${inc.severity.toLowerCase()}`}>{inc.severity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Tickets */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Recent Tickets</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Latest help desk requests</div>
            </div>
            <a href="/helpdesk" style={{ fontSize: 12, color: 'var(--accent-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }} className="btn btn-secondary btn-sm">
              View All <ArrowRight size={12} />
            </a>
          </div>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Title</th>
                  <th>Requester</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>SLA Deadline</th>
                </tr>
              </thead>
              <tbody>
                {recentTickets.map(ticket => (
                  <tr key={ticket.id}>
                    <td style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: 12.5 }}>{ticket.id}</td>
                    <td className="primary">{ticket.title}</td>
                    <td>{ticket.requester}</td>
                    <td><span className={`badge badge-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className="status-dot" style={{ background: STATUS_COLORS[ticket.status] || '#64748B' }} />
                        <span style={{ fontSize: 12.5 }}>{ticket.status}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={11} />
                        {ticket.slaDeadline}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Status + Announcements */}
        <div className="grid-2">
          {/* System Status */}
          <div className="card">
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>System Status</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>Real-time infrastructure health</div>
            {[
              { name: 'Primary File Server', status: 'Online', uptime: '99.7%', icon: <Server size={14} />, color: '#10B981', alert: 'Disk: 95%' },
              { name: 'Network Core Switch', status: 'Online', uptime: '100%', icon: <Wifi size={14} />, color: '#10B981', alert: null },
              { name: 'Perimeter Firewall', status: 'Online', uptime: '100%', icon: <Shield size={14} />, color: '#10B981', alert: null },
              { name: 'Active Directory DC', status: 'Online', uptime: '99.9%', icon: <Users size={14} />, color: '#10B981', alert: null },
              { name: 'Email Server', status: 'Online', uptime: '99.5%', icon: <Activity size={14} />, color: '#10B981', alert: null },
              { name: 'AP Floor 1 - AP-FL1-02', status: 'Offline', uptime: '0%', icon: <Wifi size={14} />, color: '#EF4444', alert: 'Check needed' },
            ].map((srv, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 5 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: `${srv.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: srv.color }}>
                  {srv.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{srv.name}</div>
                  {srv.alert && <div style={{ fontSize: 11, color: '#F59E0B' }}>⚠ {srv.alert}</div>}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'flex-end' }}>
                    <div className="status-dot" style={{ background: srv.color }} />
                    <span style={{ fontSize: 12, color: srv.color, fontWeight: 600 }}>{srv.status}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{srv.uptime}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Announcements */}
          <div className="card">
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Announcements</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>Latest IT department notices</div>
            {mockAnnouncements.map((ann, i) => (
              <div key={ann.id} style={{ padding: '14px 0', borderBottom: i < mockAnnouncements.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', flex: 1, marginRight: 8 }}>{ann.title}</div>
                  <span className={`badge ${ann.priority === 'High' ? 'badge-high' : 'badge-medium'}`}>{ann.priority}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>{ann.content}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Posted by {ann.author} · {ann.date}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
