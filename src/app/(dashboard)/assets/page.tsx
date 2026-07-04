'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getAssets, createAsset, updateAsset, deleteAsset } from '@/app/actions/assetActions';
import { Package, Plus, Search, Edit2, QrCode, Trash2, AlertTriangle, CheckCircle, Wrench, X, Archive } from 'lucide-react';

const STATUS_CONFIG: Record<string, { color: string; bg: string; dot: string }> = {
  'In Use': { color: '#2563EB', bg: 'rgba(37,99,235,0.12)', dot: '#2563EB' },
  'Available': { color: '#10B981', bg: 'rgba(16,185,129,0.12)', dot: '#10B981' },
  'Maintenance': { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', dot: '#F59E0B' },
  'Retired': { color: '#6B7280', bg: 'rgba(107,114,128,0.12)', dot: '#6B7280' },
};

const CATEGORY_ICONS: Record<string, string> = {
  'Laptop': '💻', 'Desktop': '🖥️', 'Server': '🖲️', 'Switch': '🔀',
  'Router': '📡', 'Firewall': '🔥', 'Mobile Device': '📱', 'Printer': '🖨️', 'UPS': '🔋',
};

const CATEGORIES = ['All', 'Laptop', 'Desktop', 'Server', 'Switch', 'Router', 'Firewall', 'Mobile Device', 'Printer', 'UPS'];

function daysUntilExpiry(dateStr: string): number {
  return Math.floor((new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export default function AssetsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<any | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showQR, setShowQR] = useState<any | null>(null);
  const [view, setView] = useState<'table' | 'grid'>('table');

  const [assets, setAssets] = useState<any[]>([]);

  const fetchAssets = async () => {
    const data = await getAssets();
    setAssets(data);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleCreateAsset = async (formData: FormData) => {
    const data = {
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      department: formData.get('department') as string,
      status: 'Available',
      vendor: formData.get('vendor') as string,
      value: parseFloat(formData.get('value') as string) || 0,
      assignedTo: (formData.get('assignedTo') as string) || null,
      warranty: (formData.get('warranty') as string) || null,
      ip: (formData.get('ip') as string) || null,
      serial: (formData.get('serial') as string) || null,
      purchaseDate: (formData.get('purchaseDate') as string) || null,
      notes: (formData.get('notes') as string) || null,
    };
    await createAsset(data);
    setShowCreate(false);
    fetchAssets();
  };

  const handleUpdateAsset = async (formData: FormData) => {
    if (!selectedAsset) return;
    const data = {
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      department: formData.get('department') as string,
      status: formData.get('status') as string,
      vendor: formData.get('vendor') as string,
      value: parseFloat(formData.get('value') as string) || 0,
      assignedTo: (formData.get('assignedTo') as string) || null,
      warranty: (formData.get('warranty') as string) || null,
      ip: (formData.get('ip') as string) || null,
      serial: (formData.get('serial') as string) || null,
      purchaseDate: (formData.get('purchaseDate') as string) || null,
    };
    await updateAsset(selectedAsset.id, data);
    setSelectedAsset(null);
    fetchAssets();
  };

  const handleDeleteAsset = async (id: string) => {
    if (confirm('Are you sure you want to retire this asset?')) {
      await deleteAsset(id);
      fetchAssets();
    }
  };

  const filtered = assets.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()) || (a.assignedTo || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || a.category === category;
    const matchStatus = !statusFilter || a.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const stats = [
    { label: 'Total Assets', value: assets.length, color: '#2563EB', bg: 'rgba(37,99,235,0.12)', icon: <Package size={18} /> },
    { label: 'In Use', value: assets.filter(a => a.status === 'In Use').length, color: '#2563EB', bg: 'rgba(37,99,235,0.12)', icon: <CheckCircle size={18} /> },
    { label: 'Available', value: assets.filter(a => a.status === 'Available').length, color: '#10B981', bg: 'rgba(16,185,129,0.12)', icon: <CheckCircle size={18} /> },
    { label: 'Expiring Warranty', value: assets.filter(a => a.warranty && daysUntilExpiry(a.warranty) < 180).length, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', icon: <AlertTriangle size={18} /> },
  ];

  return (
    <div>
      <Topbar title="Asset Management" subtitle="Track and manage all IT hardware and equipment" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="stat-icon-wrap" style={{ background: s.bg }}><span style={{ color: s.color }}>{s.icon}</span></div>
              </div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} className="btn btn-sm" style={{ background: category === cat ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)', border: `1px solid ${category === cat ? 'var(--accent-blue)' : 'var(--border-color)'}`, color: category === cat ? 'white' : 'var(--text-secondary)' }}>
              {CATEGORY_ICONS[cat] || '📦'} {cat}
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 22px', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: 12 }}>
            <div className="filter-row">
              <div style={{ position: 'relative' }}>
                <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="search-input" style={{ paddingLeft: 32 }} placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="">All Statuses</option>
                <option>In Use</option><option>Available</option><option>Maintenance</option><option>Retired</option>
              </select>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}><Plus size={14} /> Register Asset</button>
          </div>

          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead><tr>
                <th>Asset ID</th><th>Name</th><th>Category</th><th>Assigned To</th><th>Department</th>
                <th>Status</th><th>Warranty</th><th>Value</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {filtered.map(asset => {
                  const days = daysUntilExpiry(asset.warranty);
                  const warrantyCls = days < 90 ? '#EF4444' : days < 180 ? '#F59E0B' : 'var(--text-secondary)';
                  return (
                    <tr key={asset.id}>
                      <td style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: 12.5 }}>{asset.id}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                            {CATEGORY_ICONS[asset.category] || '📦'}
                          </div>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{asset.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>SN: {asset.serial}</div>
                          </div>
                        </div>
                      </td>
                      <td>{asset.category}</td>
                      <td>{asset.assignedTo || <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>}</td>
                      <td>{asset.department}</td>
                      <td>
                        <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 600, background: STATUS_CONFIG[asset.status]?.bg, color: STATUS_CONFIG[asset.status]?.color }}>
                          {asset.status}
                        </span>
                      </td>
                      <td style={{ fontSize: 12, color: warrantyCls }}>
                        {asset.warranty}
                        {days < 180 && <div style={{ fontSize: 10.5 }}>{days > 0 ? `${days}d left` : 'Expired'}</div>}
                      </td>
                      <td style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>${asset.value.toLocaleString()}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 5 }}>
                          <button onClick={() => setSelectedAsset(asset)} className="btn btn-secondary btn-sm btn-icon" title="Details"><Edit2 size={13} /></button>
                          <button onClick={() => setShowQR(asset)} className="btn btn-secondary btn-sm btn-icon" title="QR Code"><QrCode size={13} /></button>
                          <button onClick={() => handleDeleteAsset(asset.id)} className="btn btn-sm btn-icon" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }} title="Retire"><Archive size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Asset Detail Modal */}
      {selectedAsset && (
        <div className="modal-overlay" onClick={() => setSelectedAsset(null)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 24 }}>{CATEGORY_ICONS[selectedAsset.category] || '📦'}</div>
                <div>
                  <div className="modal-title">{selectedAsset.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedAsset.id}</div>
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelectedAsset(null)}><X size={14} /></button>
            </div>
            <div className="grid-2" style={{ gap: 12, marginBottom: 20 }}>
              {[
                ['Serial Number', selectedAsset.serial],
                ['Vendor', selectedAsset.vendor],
                ['Category', selectedAsset.category],
                ['Department', selectedAsset.department],
                ['Status', selectedAsset.status],
                ['Assigned To', selectedAsset.assignedTo || 'Unassigned'],
                ['IP Address', selectedAsset.ip || 'N/A'],
                ['Purchase Date', selectedAsset.purchaseDate],
                ['Warranty Until', selectedAsset.warranty],
                ['Asset Value', `$${selectedAsset.value.toLocaleString()}`],
              ].map(([label, value]) => (
                <div key={label} style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</div>
                </div>
              ))}
            </div>
            {selectedAsset.notes && (
              <div style={{ padding: '10px 14px', background: 'rgba(37,99,235,0.06)', borderRadius: 8, border: '1px solid rgba(37,99,235,0.15)', marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--accent-blue)', fontWeight: 600, marginBottom: 3 }}>Notes</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{selectedAsset.notes}</div>
              </div>
            )}
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>Asset History</div>
            <div className="timeline">
              {[
                { event: 'Asset purchased from ' + selectedAsset.vendor, date: selectedAsset.purchaseDate },
                ...(selectedAsset.assignedTo ? [{ event: 'Assigned to ' + selectedAsset.assignedTo, date: selectedAsset.purchaseDate }] : []),
                ...(selectedAsset.status === 'Maintenance' ? [{ event: 'Sent for maintenance', date: '2026-06-01' }] : []),
              ].map((h, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-date">{h.date}</div>
                  <div className="timeline-content">{h.event}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16, borderTop: '1px solid var(--border-color)', paddingTop: 16 }}>
              <button className="btn btn-secondary" onClick={() => setSelectedAsset(null)}>Close</button>
              <button className="btn btn-primary"><Edit2 size={13} /> Edit Asset</button>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQR && (
        <div className="modal-overlay" onClick={() => setShowQR(null)}>
          <div className="modal" style={{ maxWidth: 320, textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">QR Code — {showQR.id}</div>
              <button className="modal-close" onClick={() => setShowQR(null)}><X size={14} /></button>
            </div>
            <div style={{ padding: '20px 0' }}>
              <div style={{ width: 180, height: 180, margin: '0 auto', background: 'white', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: '#333', textAlign: 'center', padding: 10, fontFamily: 'monospace' }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>📦</div>
                  <div style={{ fontWeight: 700 }}>{showQR.id}</div>
                  <div>{showQR.name}</div>
                  <div>SN: {showQR.serial}</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{showQR.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>SN: {showQR.serial}</div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}><QrCode size={14} /> Download QR Code</button>
          </div>
        </div>
      )}

      {/* Register Asset Modal */}
      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Register New Asset</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <form action={handleCreateAsset} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Asset Name</label><input name="name" className="form-input" placeholder="e.g. Dell Latitude 5540" required /></div>
                <div className="form-group"><label className="form-label">Category</label><select name="category" className="form-select">{['Laptop','Desktop','Server','Switch','Router','Firewall','Mobile Device','Printer','UPS'].map(c=><option key={c} value={c}>{c}</option>)}</select></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Serial Number</label><input name="serial" className="form-input" placeholder="Manufacturer serial" /></div>
                <div className="form-group"><label className="form-label">Vendor</label><input name="vendor" className="form-input" placeholder="e.g. Dell Inc." required /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Purchase Date</label><input name="purchaseDate" className="form-input" type="date" /></div>
                <div className="form-group"><label className="form-label">Warranty Until</label><input name="warranty" className="form-input" type="date" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Asset Value ($)</label><input name="value" className="form-input" type="number" placeholder="0.00" required /></div>
                <div className="form-group"><label className="form-label">IP Address</label><input name="ip" className="form-input" placeholder="192.168.1.x" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Department</label><select name="department" className="form-select"><option value="IT">IT</option><option value="Finance">Finance</option><option value="HR">HR</option><option value="Network">Network</option><option value="Cybersecurity">Cybersecurity</option></select></div>
                <div className="form-group"><label className="form-label">Assign To</label><input name="assignedTo" className="form-input" placeholder="Employee name (optional)" /></div>
              </div>
              <div className="form-group"><label className="form-label">Notes</label><textarea name="notes" className="form-textarea" placeholder="Additional notes..." /></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Register Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
