'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getSecurityIncidents, getVulnerabilities } from '@/app/actions/securityActions';
import { mockSecurityTrend } from '@/lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, AlertTriangle, Eye, Plus, X, Bug, FileText } from 'lucide-react';

const SEV_CLASS: Record<string, string> = {
  'Critical': 'badge-critical', 'High': 'badge-high', 'Medium': 'badge-medium', 'Low': 'badge-low'
};
const STATUS_COLOR: Record<string, string> = {
  'Investigating': '#F59E0B', 'Contained': '#8B5CF6', 'Resolved': '#10B981', 'Closed': '#374151',
  'Open': '#EF4444', 'In Review': '#F59E0B', 'Patched': '#10B981'
};

type TabType = 'incidents' | 'vulnerabilities' | 'risk' | 'antivirus';

const RISK_MATRIX = [
  [1, 2, 3, 4, 5],
  [2, 4, 6, 8, 10],
  [3, 6, 9, 12, 15],
  [4, 8, 12, 16, 20],
  [5, 10, 15, 20, 25],
];

function getRiskClass(val: number) {
  if (val >= 20) return 'risk-critical';
  if (val >= 12) return 'risk-high';
  if (val >= 6) return 'risk-medium';
  return 'risk-low';
}

export default function SecurityPage() {
  const [tab, setTab] = useState<TabType>('incidents');
  const [showCreate, setShowCreate] = useState(false);
  const [incidents, setIncidents] = useState<any[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<any[]>([]);

  useEffect(() => {
    getSecurityIncidents().then(setIncidents);
    getVulnerabilities().then(setVulnerabilities);
  }, []);

  const stats = [
    { label: 'Open Incidents', value: incidents.filter(i => i.status !== 'Resolved' && i.status !== 'Closed').length, color: '#EF4444', icon: <AlertTriangle size={18} /> },
    { label: 'Vulnerabilities', value: vulnerabilities.filter(v => v.status === 'Open').length, color: '#F59E0B', icon: <Bug size={18} /> },
    { label: 'Critical CVEs', value: vulnerabilities.filter(v => v.severity === 'Critical').length, color: '#EF4444', icon: <Shield size={18} /> },
    { label: 'Resolved This Month', value: incidents.filter(i => i.status === 'Resolved').length, color: '#10B981', icon: <Eye size={18} /> },
  ];

  return (
    <div>
      <Topbar title="Cybersecurity" subtitle="Incident management, vulnerability tracking, and risk assessment" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
          <div className="chart-card" style={{ flex: 1 }}>
            <div className="chart-title">Security Trend</div>
            <div className="chart-subtitle">Incidents & vulnerabilities over time</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={mockSecurityTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                <Bar dataKey="incidents" name="Incidents" fill="#EF4444" radius={[3,3,0,0]} />
                <Bar dataKey="vulnerabilities" name="Vulnerabilities" fill="#F59E0B" radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Antivirus Status */}
          <div className="chart-card" style={{ width: 280 }}>
            <div className="chart-title">Antivirus Status</div>
            <div className="chart-subtitle">Endpoint protection overview</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
              {[
                { name: 'Protected Devices', value: 148, total: 156, color: '#10B981' },
                { name: 'Definitions Current', value: 145, total: 156, color: '#10B981' },
                { name: 'Scan Issues', value: 8, total: 156, color: '#F59E0B' },
                { name: 'Threats Blocked (7d)', value: 23, total: null, color: '#EF4444' },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                    <span style={{ fontWeight: 700, color: item.color }}>{item.value}{item.total ? `/${item.total}` : ''}</span>
                  </div>
                  {item.total && (
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${Math.round((item.value/item.total)*100)}%`, background: item.color }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div className="tabs">
            {(['incidents', 'vulnerabilities', 'risk', 'antivirus'] as TabType[]).map(t => (
              <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t === 'incidents' ? '🚨 Incidents' : t === 'vulnerabilities' ? '🐛 Vulnerabilities' : t === 'risk' ? '🗺️ Risk Matrix' : '🛡️ Firewall Logs'}
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}><Plus size={14} /> Report Incident</button>
        </div>

        {tab === 'incidents' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {incidents.map(inc => (
              <div key={inc.id} className="card" style={{ padding: '18px 22px', borderLeft: `3px solid ${inc.severity === 'Critical' ? '#EF4444' : inc.severity === 'High' ? '#F59E0B' : '#2563EB'}` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10, flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: 'var(--accent-blue)', fontWeight: 600 }}>{inc.id}</span>
                      <span className={`badge ${SEV_CLASS[inc.severity]}`}>{inc.severity}</span>
                      <span style={{ padding: '2px 8px', borderRadius: 10, fontSize: 11.5, fontWeight: 600, background: `${STATUS_COLOR[inc.status]}18`, color: STATUS_COLOR[inc.status] }}>{inc.status}</span>
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{inc.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{inc.description}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>Reported by: <strong style={{ color: 'var(--text-secondary)' }}>{inc.reportedBy}</strong></span>
                  <span>Affected: <strong style={{ color: 'var(--text-secondary)' }}>{inc.affected}</strong></span>
                  <span>Date: <strong style={{ color: 'var(--text-secondary)' }}>{inc.date}</strong></span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button className="btn btn-secondary btn-sm">View Details</button>
                  <button className="btn btn-secondary btn-sm">Assign</button>
                  <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#10B981' }}>Mark Resolved</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'vulnerabilities' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr><th>ID</th><th>Title</th><th>System</th><th>CVSS</th><th>Severity</th><th>Status</th><th>Owner</th><th>Discovered</th></tr></thead>
                <tbody>
                  {vulnerabilities.map(v => (
                    <tr key={v.id}>
                      <td style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: 12.5 }}>{v.id}</td>
                      <td className="primary">{v.title}</td>
                      <td>{v.system}</td>
                      <td>
                        <span style={{ fontSize: 13, fontWeight: 800, color: v.cvss >= 9 ? '#EF4444' : v.cvss >= 7 ? '#F59E0B' : '#2563EB' }}>
                          {v.cvss}
                        </span>
                      </td>
                      <td><span className={`badge ${SEV_CLASS[v.severity]}`}>{v.severity}</span></td>
                      <td>
                        <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 600, background: `${STATUS_COLOR[v.status] || '#374151'}18`, color: STATUS_COLOR[v.status] || '#374151' }}>
                          {v.status}
                        </span>
                      </td>
                      <td>{v.owner}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.discovered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'risk' && (
          <div className="grid-2" style={{ gap: 20 }}>
            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Risk Assessment Matrix</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Likelihood (X-axis) × Impact (Y-axis)</div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>
                  {['Very High', 'High', 'Med', 'Low', 'Very Low'].map(l => <div key={l}>{l}</div>)}
                </div>
                <div style={{ flex: 1 }}>
                  {RISK_MATRIX.map((row, ri) => (
                    <div key={ri} style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                      {row.map((val, ci) => (
                        <div key={ci} className={`risk-cell ${getRiskClass(val)}`} style={{ flex: 1, fontSize: 12 }}>{val}</div>
                      ))}
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: 10, color: 'var(--text-muted)', marginTop: 6 }}>
                    {['VL', 'Low', 'Med', 'High', 'VH'].map(l => <div key={l}>{l}</div>)}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16, fontSize: 11, marginTop: 10 }}>
                {[['#10B981', 'Low (1-5)'], ['#F59E0B', 'Medium (6-11)'], ['#EF4444', 'High (12-19)'], ['rgba(239,68,68,0.8)', 'Critical (20+)']].map(([c, l]) => (
                  <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />{l}
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Top Risk Items</div>
              {[
                { risk: 'Unpatched Critical Systems', likelihood: 4, impact: 5, score: 20, owner: 'Lisa Chen' },
                { risk: 'Phishing Susceptibility', likelihood: 4, impact: 4, score: 16, owner: 'Marcus Thompson' },
                { risk: 'Weak Password Policy', likelihood: 3, impact: 4, score: 12, owner: 'Adrian Mercer' },
                { risk: 'Outdated AV Definitions', likelihood: 2, impact: 3, score: 6, owner: 'Priya Sharma' },
                { risk: 'Missing Backup Verification', likelihood: 2, impact: 5, score: 10, owner: 'Sarah Williams' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: getRiskClass(r.score).includes('critical') ? 'rgba(239,68,68,0.2)' : getRiskClass(r.score).includes('high') ? 'rgba(239,68,68,0.12)' : getRiskClass(r.score).includes('medium') ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: r.score >= 20 ? '#EF4444' : r.score >= 12 ? '#EF4444' : r.score >= 6 ? '#F59E0B' : '#10B981', flexShrink: 0 }}>
                    {r.score}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{r.risk}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Owner: {r.owner}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'antivirus' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr><th>Device</th><th>User</th><th>AV Status</th><th>Definitions</th><th>Last Scan</th><th>Threats</th></tr></thead>
                <tbody>
                  {[
                    { device: 'WS-IT-001', user: 'Adrian Mercer', av: 'Protected', defs: 'Current', lastScan: '2026-07-04 03:00', threats: 0 },
                    { device: 'WS-FIN-004', user: 'David Kim', av: 'Protected', defs: 'Current', lastScan: '2026-07-04 02:00', threats: 0 },
                    { device: 'WS-HR-004', user: 'Rachel Foster', av: 'Issue', defs: 'Outdated', lastScan: '2026-06-28 18:00', threats: 1 },
                    { device: 'WS-NET-002', user: 'Lisa Chen', av: 'Protected', defs: 'Current', lastScan: '2026-07-04 04:00', threats: 0 },
                    { device: 'WS-SEC-001', user: 'Marcus Thompson', av: 'Protected', defs: 'Current', lastScan: '2026-07-04 01:00', threats: 0 },
                    { device: 'LAPTOP-MGR-01', user: 'Sarah Williams', av: 'Protected', defs: 'Current', lastScan: '2026-07-03 22:00', threats: 0 },
                  ].map((d, i) => (
                    <tr key={i}>
                      <td style={{ fontFamily: 'monospace', fontSize: 12.5, color: 'var(--text-primary)', fontWeight: 600 }}>{d.device}</td>
                      <td>{d.user}</td>
                      <td>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: d.av === 'Protected' ? '#10B981' : '#EF4444', fontSize: 12.5, fontWeight: 600 }}>
                          <div className="status-dot" style={{ background: d.av === 'Protected' ? '#10B981' : '#EF4444' }} />{d.av}
                        </span>
                      </td>
                      <td><span className={`badge ${d.defs === 'Current' ? 'badge-active' : 'badge-warning'}`}>{d.defs}</span></td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{d.lastScan}</td>
                      <td style={{ color: d.threats > 0 ? '#EF4444' : '#10B981', fontWeight: 700 }}>{d.threats}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Report Security Incident</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group"><label className="form-label">Incident Title</label><input className="form-input" placeholder="Brief description of the security incident" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Severity</label><select className="form-select"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
                <div className="form-group"><label className="form-label">Type</label><select className="form-select"><option>Phishing</option><option>Malware</option><option>Unauthorized Access</option><option>Data Breach</option><option>Other</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Affected Systems / Users</label><input className="form-input" placeholder="Specify what is affected" /></div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Detailed description, timeline, evidence..." /></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-danger">🚨 Report Incident</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
