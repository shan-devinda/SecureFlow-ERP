'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getPurchaseOrders } from '@/app/actions/procurementActions';
import { ShoppingCart, Plus, CheckCircle, XCircle, Clock, Truck, X } from 'lucide-react';

const STATUS_CONFIG: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  'Pending Approval': { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', icon: <Clock size={12} /> },
  'Approved': { color: '#2563EB', bg: 'rgba(37,99,235,0.12)', icon: <CheckCircle size={12} /> },
  'Delivered': { color: '#10B981', bg: 'rgba(16,185,129,0.12)', icon: <Truck size={12} /> },
  'Rejected': { color: '#EF4444', bg: 'rgba(239,68,68,0.12)', icon: <XCircle size={12} /> },
};

export default function ProcurementPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [approveId, setApproveId] = useState<string | null>(null);
  const [procurement, setProcurement] = useState<any[]>([]);

  useEffect(() => {
    getPurchaseOrders().then(data => {
      setProcurement(data.map(p => ({ ...p, id: p.poId })));
    });
  }, []);

  const stats = [
    { label: 'Total Requests', value: procurement.length, color: '#2563EB', icon: <ShoppingCart size={18} /> },
    { label: 'Pending Approval', value: procurement.filter(p => p.status === 'Pending Approval').length, color: '#F59E0B', icon: <Clock size={18} /> },
    { label: 'Approved', value: procurement.filter(p => p.status === 'Approved').length, color: '#2563EB', icon: <CheckCircle size={18} /> },
    { label: 'Total Value', value: `$${procurement.reduce((s, p) => s + p.amount, 0).toLocaleString()}`, color: '#8B5CF6', icon: <ShoppingCart size={18} /> },
  ];

  return (
    <div>
      <Topbar title="Procurement" subtitle="Purchase requests, vendor management, and approval workflows" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}><Plus size={14} /> New Purchase Request</button>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead><tr><th>PO ID</th><th>Item Description</th><th>Requested By</th><th>Vendor</th><th>Amount</th><th>Status</th><th>Date</th><th>Delivery</th><th>Actions</th></tr></thead>
              <tbody>
                {procurement.map(po => (
                  <tr key={po.id}>
                    <td style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: 12.5 }}>{po.id}</td>
                    <td className="primary">{po.item}</td>
                    <td>{po.requestedBy}</td>
                    <td>{po.vendor}</td>
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${po.amount.toLocaleString()}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 600, background: STATUS_CONFIG[po.status]?.bg, color: STATUS_CONFIG[po.status]?.color }}>
                        {STATUS_CONFIG[po.status]?.icon}{po.status}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{po.date}</td>
                    <td style={{ fontSize: 12, color: po.deliveryDate ? 'var(--text-secondary)' : 'var(--text-muted)' }}>{po.deliveryDate || '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 5 }}>
                        {po.status === 'Pending Approval' && (
                          <>
                            <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#10B981' }} onClick={() => setApproveId(po.id)}>Approve</button>
                            <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}>Reject</button>
                          </>
                        )}
                        {po.status !== 'Pending Approval' && (
                          <button className="btn btn-secondary btn-sm">Details</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Approval workflow visualization */}
        <div className="card" style={{ marginTop: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Approval Workflow</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            {[
              { step: '1', label: 'Request Submitted', status: 'done' },
              { step: '2', label: 'Department Head Review', status: 'done' },
              { step: '3', label: 'IT Manager Approval', status: 'active' },
              { step: '4', label: 'Purchase Order Issued', status: 'pending' },
              { step: '5', label: 'Delivery & Receipt', status: 'pending' },
            ].map((s, i, arr) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < arr.length - 1 ? 1 : 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: s.status === 'done' ? '#10B981' : s.status === 'active' ? '#2563EB' : 'rgba(255,255,255,0.08)', border: `2px solid ${s.status === 'done' ? '#10B981' : s.status === 'active' ? '#2563EB' : 'var(--border-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: s.status === 'pending' ? 'var(--text-muted)' : 'white' }}>
                    {s.status === 'done' ? '✓' : s.step}
                  </div>
                  <div style={{ fontSize: 11, color: s.status === 'done' ? '#10B981' : s.status === 'active' ? 'var(--accent-blue)' : 'var(--text-muted)', textAlign: 'center', maxWidth: 80, lineHeight: 1.3 }}>{s.label}</div>
                </div>
                {i < arr.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: s.status === 'done' ? '#10B981' : 'var(--border-color)', marginBottom: 22, marginLeft: 4, marginRight: 4 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">New Purchase Request</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group"><label className="form-label">Item Description</label><input className="form-input" placeholder="Detailed description of what you need to purchase" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Vendor / Supplier</label><input className="form-input" placeholder="Preferred vendor" /></div>
                <div className="form-group"><label className="form-label">Estimated Cost ($)</label><input className="form-input" type="number" placeholder="0.00" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Quantity</label><input className="form-input" type="number" placeholder="1" /></div>
                <div className="form-group"><label className="form-label">Required By</label><input className="form-input" type="date" /></div>
              </div>
              <div className="form-group"><label className="form-label">Business Justification</label><textarea className="form-textarea" placeholder="Why is this purchase necessary?" /></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary">Submit Request</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
