'use client';
import { useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { mockTicketTrend, mockAssetDistribution, mockSecurityTrend } from '@/lib/mockData';
import { BarChart3, Download, FileText, Shield, Package, Ticket, Users } from 'lucide-react';

const REPORT_TYPES = [
  { id: 'tickets', label: 'Ticket Report', icon: <Ticket size={18} />, color: '#2563EB', desc: 'Help desk ticket statistics and SLA compliance' },
  { id: 'assets', label: 'Asset Report', icon: <Package size={18} />, color: '#10B981', desc: 'Hardware inventory, lifecycle, and value report' },
  { id: 'security', label: 'Security Report', icon: <Shield size={18} />, color: '#EF4444', desc: 'Incident summary, vulnerability, and compliance' },
  { id: 'users', label: 'User Activity', icon: <Users size={18} />, color: '#8B5CF6', desc: 'Login history, activity logs, and access audit' },
  { id: 'sla', label: 'SLA Report', icon: <BarChart3 size={18} />, color: '#F59E0B', desc: 'SLA compliance rates per category and engineer' },
  { id: 'financial', label: 'Financial Report', icon: <FileText size={18} />, color: '#06B6D4', desc: 'IT budget, asset value, and license cost summary' },
];

const SLA_DATA = [
  { category: 'Network', met: 92, missed: 8 },
  { category: 'Email', met: 97, missed: 3 },
  { category: 'Hardware', met: 88, missed: 12 },
  { category: 'Software', met: 95, missed: 5 },
  { category: 'Access', met: 99, missed: 1 },
  { category: 'Server', met: 84, missed: 16 },
];

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState('tickets');
  const [dateRange, setDateRange] = useState('month');

  return (
    <div>
      <Topbar title="Reports" subtitle="Generate and export IT operational reports" />
      <div className="page-container">

        {/* Report type selector */}
        <div className="grid-3" style={{ marginBottom: 24 }}>
          {REPORT_TYPES.map(rt => (
            <div key={rt.id} className="card" style={{ cursor: 'pointer', borderLeft: activeReport === rt.id ? `3px solid ${rt.color}` : '3px solid transparent', background: activeReport === rt.id ? `${rt.color}08` : 'var(--bg-card)' }} onClick={() => setActiveReport(rt.id)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: `${rt.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: rt.color, flexShrink: 0 }}>{rt.icon}</div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{rt.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{rt.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['week', 'month', 'quarter', 'year'].map(r => (
              <button key={r} className="btn btn-sm" onClick={() => setDateRange(r)} style={{ background: dateRange === r ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)', border: `1px solid ${dateRange === r ? 'var(--accent-blue)' : 'var(--border-color)'}`, color: dateRange === r ? 'white' : 'var(--text-secondary)', textTransform: 'capitalize' }}>
                {r === 'week' ? 'This Week' : r === 'month' ? 'This Month' : r === 'quarter' ? 'Q2 2026' : '2026 YTD'}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm"><Download size={13} /> Export PDF</button>
            <button className="btn btn-secondary btn-sm"><Download size={13} /> Export Excel</button>
            <button className="btn btn-secondary btn-sm"><Download size={13} /> Export CSV</button>
          </div>
        </div>

        {/* Ticket Report */}
        {activeReport === 'tickets' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-4">
              {[
                { label: 'Total Tickets', value: 210, sub: 'All time' },
                { label: 'Resolved', value: 187, sub: '89% resolution rate' },
                { label: 'Avg. Resolution', value: '4.2h', sub: 'Mean time to resolve' },
                { label: 'SLA Compliance', value: '94%', sub: 'Above target (90%)' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--accent-blue)' }}>{s.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>
            <div className="chart-card">
              <div className="chart-title">Monthly Ticket Volume</div>
              <div className="chart-subtitle">Open vs. closed tickets trend</div>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={mockTicketTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="open" name="Open" stroke="#2563EB" fill="url(#g1)" strokeWidth={2} />
                  <Area type="monotone" dataKey="closed" name="Closed" stroke="#10B981" fill="url(#g2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Asset Report */}
        {activeReport === 'assets' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-4">
              {[
                { label: 'Total Assets', value: 342, sub: 'Registered in system' },
                { label: 'Total Value', value: '$284K', sub: 'Book value estimate' },
                { label: 'Utilization', value: '78%', sub: 'In-use assets' },
                { label: 'Expiring Warranty', value: 8, sub: 'Within 6 months' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#10B981' }}>{s.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>
            <div className="grid-2" style={{ gap: 20 }}>
              <div className="chart-card">
                <div className="chart-title">Asset Distribution by Category</div>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={mockAssetDistribution} cx="50%" cy="50%" outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                      {mockAssetDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-card">
                <div className="chart-title">Asset Status Breakdown</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={[{ name: 'In Use', value: 267 }, { name: 'Available', value: 58 }, { name: 'Maintenance', value: 12 }, { name: 'Retired', value: 5 }]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                    <Bar dataKey="value" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Security Report */}
        {activeReport === 'security' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-4">
              {[
                { label: 'Total Incidents', value: 5, sub: 'YTD 2026' },
                { label: 'Resolved', value: 3, sub: '60% resolution rate' },
                { label: 'Open Vulnerabilities', value: 3, sub: 'Requiring patches' },
                { label: 'Compliance Score', value: '87%', sub: 'ISO 27001 aligned' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#EF4444' }}>{s.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>
            <div className="chart-card">
              <div className="chart-title">Security Incidents & Vulnerabilities Trend</div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={mockSecurityTrend} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="incidents" name="Incidents" fill="#EF4444" radius={[3,3,0,0]} />
                  <Bar dataKey="vulnerabilities" name="Vulnerabilities" fill="#F59E0B" radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* SLA Report */}
        {activeReport === 'sla' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="chart-card">
              <div className="chart-title">SLA Compliance by Category</div>
              <div className="chart-subtitle">Percentage of tickets meeting SLA targets</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={SLA_DATA} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="category" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="met" name="SLA Met %" fill="#10B981" radius={[4,4,0,0]} />
                  <Bar dataKey="missed" name="SLA Missed %" fill="#EF4444" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Audit log / User activity */}
        {(activeReport === 'users' || activeReport === 'financial') && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--border-color)', fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
              {activeReport === 'users' ? 'System Audit Log' : 'IT Financial Summary'}
            </div>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                {activeReport === 'users' ? (
                  <>
                    <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Module</th><th>IP Address</th><th>Result</th></tr></thead>
                    <tbody>
                      {[
                        { ts: '2026-07-04 09:00', user: 'Adrian Mercer', action: 'User Created', module: 'User Management', ip: '192.168.1.45', result: 'Success' },
                        { ts: '2026-07-04 08:45', user: 'Sarah Williams', action: 'Project Updated', module: 'Projects', ip: '192.168.1.50', result: 'Success' },
                        { ts: '2026-07-04 08:30', user: 'Emily Rodriguez', action: 'Asset Assigned', module: 'Asset Management', ip: '192.168.1.55', result: 'Success' },
                        { ts: '2026-07-04 08:15', user: 'James Carter', action: 'Ticket Resolved', module: 'Help Desk', ip: '192.168.1.60', result: 'Success' },
                        { ts: '2026-07-04 07:45', user: 'Unknown', action: 'Failed Login', module: 'Authentication', ip: '185.220.101.47', result: 'Failed' },
                        { ts: '2026-07-04 07:30', user: 'Marcus Thompson', action: 'Incident Reported', module: 'Cybersecurity', ip: '192.168.1.65', result: 'Success' },
                      ].map((log, i) => (
                        <tr key={i}>
                          <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{log.ts}</td>
                          <td className="primary">{log.user}</td>
                          <td>{log.action}</td>
                          <td><span className="badge badge-info">{log.module}</span></td>
                          <td style={{ fontFamily: 'monospace', fontSize: 12.5 }}>{log.ip}</td>
                          <td><span className={`badge ${log.result === 'Success' ? 'badge-active' : 'badge-critical'}`}>{log.result}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                ) : (
                  <>
                    <thead><tr><th>Category</th><th>Item</th><th>Budget</th><th>Spent</th><th>Remaining</th><th>Utilization</th></tr></thead>
                    <tbody>
                      {[
                        { cat: 'Hardware', item: 'PC & Laptops', budget: 50000, spent: 32500 },
                        { cat: 'Software', item: 'Licenses & SaaS', budget: 40000, spent: 38600 },
                        { cat: 'Network', item: 'Network Infrastructure', budget: 35000, spent: 17000 },
                        { cat: 'Security', item: 'Security Tools', budget: 25000, spent: 12400 },
                        { cat: 'Maintenance', item: 'Support & Warranty', budget: 15000, spent: 8200 },
                        { cat: 'Training', item: 'Staff Development', budget: 10000, spent: 4600 },
                      ].map((f, i) => {
                        const pct = Math.round((f.spent / f.budget) * 100);
                        return (
                          <tr key={i}>
                            <td><span className="badge badge-info">{f.cat}</span></td>
                            <td className="primary">{f.item}</td>
                            <td>${f.budget.toLocaleString()}</td>
                            <td style={{ color: '#10B981', fontWeight: 600 }}>${f.spent.toLocaleString()}</td>
                            <td style={{ color: pct > 90 ? '#EF4444' : 'var(--text-secondary)' }}>${(f.budget - f.spent).toLocaleString()}</td>
                            <td style={{ minWidth: 120 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div className="progress-bar" style={{ flex: 1 }}>
                                  <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 90 ? '#EF4444' : pct >= 75 ? '#F59E0B' : '#10B981' }} />
                                </div>
                                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{pct}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </>
                )}
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
