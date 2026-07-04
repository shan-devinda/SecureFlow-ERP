'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getLicenses } from '@/app/actions/licenseActions';
import { Key, Plus, AlertTriangle, CheckCircle, Clock, X } from 'lucide-react';

function daysLeft(dateStr: string): number {
  return Math.floor((new Date(dateStr).getTime() - Date.now()) / 86400000);
}

export default function LicensesPage() {
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [licenses, setLicenses] = useState<any[]>([]);

  useEffect(() => {
    getLicenses().then(data => {
      setLicenses(data.map(l => ({ ...l, id: l.licenseId })));
    });
  }, []);

  const filtered = licenses.filter(l =>
    l.software.toLowerCase().includes(search.toLowerCase()) ||
    l.vendor.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { label: 'Total Licenses', value: licenses.length, color: '#2563EB', icon: <Key size={18} /> },
    { label: 'Active', value: licenses.filter(l => l.status === 'Active').length, color: '#10B981', icon: <CheckCircle size={18} /> },
    { label: 'Expiring Soon', value: licenses.filter(l => l.status === 'Expiring Soon').length, color: '#F59E0B', icon: <AlertTriangle size={18} /> },
    { label: 'Total Annual Cost', value: `$${licenses.reduce((s, l) => s + l.cost, 0).toLocaleString()}`, color: '#8B5CF6', icon: <Key size={18} /> },
  ];

  return (
    <div>
      <Topbar title="License Management" subtitle="Track software licenses, expiry dates, and seat allocation" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        {/* Expiring alerts */}
        {licenses.filter(l => daysLeft(l.expiryDate) < 60).map(l => (
          <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 10, marginBottom: 12 }}>
            <AlertTriangle size={16} color="#F59E0B" />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{l.software}</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)', marginLeft: 8 }}>expires in {daysLeft(l.expiryDate)} days ({l.expiryDate})</span>
            </div>
            <button className="btn btn-sm" style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#F59E0B', fontSize: 12 }}>Renew Now</button>
          </div>
        ))}

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: 12 }}>
            <input className="search-input" placeholder="Search licenses..." value={search} onChange={e => setSearch(e.target.value)} />
            <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}><Plus size={14} /> Add License</button>
          </div>

          <div style={{ padding: '8px 0' }}>
            {filtered.map(lic => {
              const pct = Math.round((lic.usedSeats / lic.totalSeats) * 100);
              const days = daysLeft(lic.expiryDate);
              const barColor = pct >= 90 ? '#EF4444' : pct >= 75 ? '#F59E0B' : '#10B981';
              const daysColor = days < 30 ? '#EF4444' : days < 60 ? '#F59E0B' : 'var(--text-muted)';
              return (
                <div key={lic.id} style={{ padding: '16px 22px', borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'none'}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{lic.software}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{lic.vendor} · {lic.type} · {lic.id}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={`badge ${lic.status === 'Active' ? 'badge-active' : lic.status === 'Expiring Soon' ? 'badge-warning' : 'badge-critical'}`}>{lic.status}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                        <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Seat Usage</span>
                        <span style={{ fontSize: 11.5, fontWeight: 700, color: barColor }}>{lic.usedSeats}/{lic.totalSeats} ({pct}%)</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: barColor }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 20 }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Expires</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: daysColor }}>{lic.expiryDate}</div>
                        <div style={{ fontSize: 11, color: daysColor }}>{days > 0 ? `${days}d left` : 'Expired'}</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Annual Cost</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>${lic.cost.toLocaleString()}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm">Allocate</button>
                      <button className="btn btn-secondary btn-sm">History</button>
                    </div>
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
              <div className="modal-title">Register New License</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group"><label className="form-label">Software Name</label><input className="form-input" placeholder="e.g. Adobe Creative Cloud" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Vendor</label><input className="form-input" placeholder="e.g. Adobe" /></div>
                <div className="form-group"><label className="form-label">License Type</label><select className="form-select"><option>Subscription</option><option>Perpetual</option><option>Annual</option><option>Monthly</option></select></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Total Seats</label><input className="form-input" type="number" placeholder="Number of seats" /></div>
                <div className="form-group"><label className="form-label">Annual Cost ($)</label><input className="form-input" type="number" placeholder="0.00" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Purchase Date</label><input className="form-input" type="date" /></div>
                <div className="form-group"><label className="form-label">Expiry Date</label><input className="form-input" type="date" /></div>
              </div>
              <div className="form-group"><label className="form-label">License Key</label><input className="form-input" placeholder="XXXX-XXXX-XXXX-XXXX (stored encrypted)" /></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary">Register License</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
