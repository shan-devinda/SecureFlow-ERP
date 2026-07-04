'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getDocuments } from '@/app/actions/documentActions';
import { FolderOpen, Upload, Search, FileText, CheckCircle, Clock, X } from 'lucide-react';

const CAT_ICONS: Record<string, string> = {
  'Policy': '📋', 'SOP': '📄', 'DR Plan': '🔄', 'Network Diagram': '🌐',
  'User Manual': '📖', 'Security Report': '🛡️', 'Configuration': '⚙️',
};
const STATUS_CONFIG: Record<string, { color: string; class: string }> = {
  'Approved': { color: '#10B981', class: 'badge-active' },
  'Pending Review': { color: '#F59E0B', class: 'badge-warning' },
  'Draft': { color: '#64748B', class: 'badge-inactive' },
};
const CATEGORIES = ['All', 'Policy', 'SOP', 'DR Plan', 'Network Diagram', 'User Manual', 'Security Report'];

export default function DocumentsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    getDocuments().then(setDocuments);
  }, []);

  const filtered = documents.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) || d.uploadedBy.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || d.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div>
      <Topbar title="Documentation Center" subtitle="SOPs, policies, network diagrams, and IT documentation" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {[
            { label: 'Total Documents', value: documents.length, color: '#2563EB', icon: <FileText size={18} /> },
            { label: 'Approved', value: documents.filter(d => d.status === 'Approved').length, color: '#10B981', icon: <CheckCircle size={18} /> },
            { label: 'Pending Review', value: documents.filter(d => d.status === 'Pending Review').length, color: '#F59E0B', icon: <Clock size={18} /> },
            { label: 'Categories', value: CATEGORIES.length - 1, color: '#8B5CF6', icon: <FolderOpen size={18} /> },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} className="btn btn-sm" style={{ background: category === cat ? 'var(--accent-blue)' : 'rgba(255,255,255,0.05)', border: `1px solid ${category === cat ? 'var(--accent-blue)' : 'var(--border-color)'}`, color: category === cat ? 'white' : 'var(--text-secondary)' }}>
              {CAT_ICONS[cat] || '📁'} {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="search-input" style={{ paddingLeft: 30 }} placeholder="Search documents..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={() => setShowUpload(true)}><Upload size={14} /> Upload Document</button>
        </div>

        <div className="grid-3">
          {filtered.map(doc => (
            <div key={doc.id} className="card" style={{ cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => setSelectedDoc(doc)}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                  {CAT_ICONS[doc.category] || '📄'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3, lineHeight: 1.3 }}>{doc.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{doc.category}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span className={`badge ${STATUS_CONFIG[doc.status]?.class}`}>{doc.status}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', padding: '2px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: 6 }}>{doc.version}</span>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                <span>By {doc.uploadedBy}</span>
                <span>{doc.size}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{doc.date}</div>
            </div>
          ))}
        </div>
      </div>

      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 28 }}>{CAT_ICONS[selectedDoc.category] || '📄'}</div>
                <div>
                  <div className="modal-title" style={{ fontSize: 15 }}>{selectedDoc.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{selectedDoc.id}</div>
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelectedDoc(null)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Category', selectedDoc.category], ['Version', selectedDoc.version], ['Status', selectedDoc.status], ['Uploaded By', selectedDoc.uploadedBy], ['Upload Date', selectedDoc.date], ['File Size', selectedDoc.size]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{l}</span>
                  <span style={{ fontSize: 12.5, color: 'var(--text-primary)', fontWeight: 500 }}>{v}</span>
                </div>
              ))}
              <div style={{ padding: '12px', background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)', borderRadius: 8, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {selectedDoc.description || 'No description available.'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 20, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setSelectedDoc(null)}>Close</button>
              <button className="btn btn-secondary">📋 Request Review</button>
              <button className="btn btn-primary">⬇️ Download</button>
            </div>
          </div>
        </div>
      )}

      {showUpload && (
        <div className="modal-overlay" onClick={() => setShowUpload(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Upload Document</div>
              <button className="modal-close" onClick={() => setShowUpload(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ border: '2px dashed var(--border-color)', borderRadius: 10, padding: '32px', textAlign: 'center', cursor: 'pointer' }}>
                <Upload size={32} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 6 }}>Drop your file here or <span style={{ color: 'var(--accent-blue)' }}>browse</span></div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>PDF, DOCX, VSDX, PNG, ZIP — Max 50MB</div>
              </div>
              <div className="form-group"><label className="form-label">Document Title</label><input className="form-input" placeholder="Full document title" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Category</label><select className="form-select">{CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}</select></div>
                <div className="form-group"><label className="form-label">Version</label><input className="form-input" placeholder="e.g. v1.0" /></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief document description..." /></div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '10px 12px', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 8 }}>
                <input type="checkbox" id="requireApproval" />
                <label htmlFor="requireApproval" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>Require manager approval before publishing</label>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowUpload(false)}>Cancel</button>
                <button className="btn btn-primary"><Upload size={14} /> Upload</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
