'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getNetworkDevices } from '@/app/actions/networkActions';
import { Wifi, Server, Shield, Plus, Activity, X } from 'lucide-react';

const TYPE_ICON: Record<string, string> = {
  'Switch': '🔀', 'Router': '📡', 'Firewall': '🔥', 'Access Point': '📶', 'Server': '🖲️',
};

export default function NetworkPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [devices, setDevices] = useState<any[]>([]);

  useEffect(() => {
    getNetworkDevices().then(setDevices);
  }, []);

  const online = devices.filter(d => d.status === 'Online').length;
  const offline = devices.filter(d => d.status === 'Offline').length;

  return (
    <div>
      <Topbar title="Network" subtitle="Network device management, IP tracking, and infrastructure monitoring" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {[
            { label: 'Total Devices', value: devices.length, color: '#2563EB', icon: <Wifi size={18} /> },
            { label: 'Online', value: online, color: '#10B981', icon: <Activity size={18} /> },
            { label: 'Offline', value: offline, color: '#EF4444', icon: <Wifi size={18} /> },
            { label: 'Network Health', value: devices.length ? `${Math.round((online / devices.length) * 100)}%` : '0%', color: '#10B981', icon: <Shield size={18} /> },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        {/* Network topology visual */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Network Topology (Logical View)</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>Live infrastructure overview</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '10px 0' }}>
            {/* Internet */}
            <div style={{ padding: '8px 20px', background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.3)', borderRadius: 8, fontSize: 13, fontWeight: 600, color: 'var(--accent-blue)' }}>🌐 Internet</div>
            <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
            {/* Firewall */}
            <div style={{ padding: '8px 20px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, fontSize: 13, fontWeight: 600, color: '#EF4444' }}>🔥 Perimeter Firewall (FW-PERIM-01)</div>
            <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
            {/* Core Router */}
            <div style={{ padding: '8px 20px', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 8, fontSize: 13, fontWeight: 600, color: '#F59E0B' }}>📡 Core Router (RTR-CORE-01)</div>
            <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
            {/* Core Switch */}
            <div style={{ padding: '8px 20px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 8, fontSize: 13, fontWeight: 600, color: '#10B981' }}>🔀 Core Switch (SW-CORE-01)</div>
            <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
                <div style={{ padding: '6px 14px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#06B6D4' }}>🖲️ Server Farm</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
                <div style={{ padding: '6px 14px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#8B5CF6' }}>🔀 Distribution Switch</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 2, height: 24, background: 'var(--border-color)' }} />
                <div style={{ padding: '6px 14px', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.25)', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#2563EB' }}>📶 Wireless APs</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
          <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}><Plus size={14} /> Add Device</button>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead><tr><th>Device</th><th>Type</th><th>IP Address</th><th>Location</th><th>Status</th><th>Uptime</th><th>Vendor / Model</th><th>Actions</th></tr></thead>
              <tbody>
                {devices.map(dev => (
                  <tr key={dev.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ fontSize: 18 }}>{TYPE_ICON[dev.type] || '📦'}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{dev.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{dev.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>{dev.type}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: 12.5 }}>{dev.ip}</td>
                    <td>{dev.location}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className="status-dot" style={{ background: dev.status === 'Online' ? 'var(--accent-green)' : 'var(--accent-red)', animation: dev.status === 'Online' ? 'pulse-glow 2s infinite' : 'none' }} />
                        <span style={{ fontSize: 12.5, color: dev.status === 'Online' ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 600 }}>{dev.status}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5, color: dev.status === 'Online' ? 'var(--text-secondary)' : 'var(--text-muted)' }}>{dev.uptime || '—'}</td>
                    <td style={{ fontSize: 12 }}>{dev.vendor} {dev.model}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button className="btn btn-secondary btn-sm">View</button>
                        {dev.status === 'Offline' && <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}>Alert</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* IP Address Management */}
        <div className="card" style={{ marginTop: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>IP Address Pool Overview</div>
          <div className="grid-3">
            {[
              { range: '10.0.0.0/24', used: 18, total: 254, purpose: 'Server VLAN' },
              { range: '192.168.1.0/24', used: 87, total: 254, purpose: 'User VLAN' },
              { range: '192.168.100.0/24', used: 12, total: 254, purpose: 'Management VLAN' },
            ].map((pool, i) => {
              const pct = Math.round((pool.used / pool.total) * 100);
              const barColor = pct >= 80 ? '#EF4444' : pct >= 60 ? '#F59E0B' : '#10B981';
              return (
                <div key={i} style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{pool.range}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>{pool.purpose}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Used IPs</span>
                    <span style={{ fontWeight: 700, color: barColor }}>{pool.used}/{pool.total} ({pct}%)</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: barColor }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Network Device</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group"><label className="form-label">Device Name</label><input className="form-input" placeholder="e.g. SW-FLOOR2-01" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Type</label><select className="form-select"><option>Switch</option><option>Router</option><option>Firewall</option><option>Access Point</option><option>Server</option></select></div>
                <div className="form-group"><label className="form-label">IP Address</label><input className="form-input" placeholder="192.168.x.x" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Vendor</label><input className="form-input" placeholder="e.g. Cisco" /></div>
                <div className="form-group"><label className="form-label">Model</label><input className="form-input" placeholder="e.g. Catalyst 9200" /></div>
              </div>
              <div className="form-group"><label className="form-label">Location</label><input className="form-input" placeholder="e.g. Floor 2 IDF" /></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary">Add Device</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
