'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getTickets, createTicket, updateTicket, addComment } from '@/app/actions/ticketActions';
import { Ticket, Plus, Search, Clock, MessageSquare, Paperclip, X, Send, ChevronDown } from 'lucide-react';

const STATUS_ORDER = ['New', 'Assigned', 'In Progress', 'Waiting', 'Resolved', 'Closed'];
const STATUS_COLOR: Record<string, string> = {
  'New': '#2563EB', 'Assigned': '#8B5CF6', 'In Progress': '#F59E0B',
  'Waiting': '#64748B', 'Resolved': '#10B981', 'Closed': '#374151'
};
const PRIORITY_CLASS: Record<string, string> = {
  'Critical': 'badge-critical', 'High': 'badge-high', 'Medium': 'badge-medium', 'Low': 'badge-low'
};

function SLATimer({ deadline }: { deadline: string }) {
  const remaining = new Date(deadline).getTime() - Date.now();
  const hours = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const overdue = remaining < 0;
  const urgent = remaining < 3600000 && remaining > 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: overdue ? '#EF4444' : urgent ? '#F59E0B' : 'var(--text-muted)' }}>
      <Clock size={10} />
      {overdue ? `${Math.abs(hours)}h overdue` : `${hours}h ${mins}m left`}
    </div>
  );
}

type TabType = 'kanban' | 'list' | 'create';

export default function HelpdeskPage() {
  const [tab, setTab] = useState<TabType>('kanban');
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [newComment, setNewComment] = useState('');
  const [newTicket, setNewTicket] = useState({ title: '', description: '', category: 'Network', priority: 'Medium' });

  const fetchTickets = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCreateTicket = async () => {
    if (!newTicket.title || !newTicket.description) return;
    await createTicket({
      ...newTicket,
      requester: 'Current User',
      status: 'New',
    });
    setNewTicket({ title: '', description: '', category: 'Network', priority: 'Medium' });
    setTab('list');
    fetchTickets();
  };

  const handleUpdateStatus = async (status: string) => {
    if (!selectedTicket) return;
    await updateTicket(selectedTicket.id, { status });
    setSelectedTicket(null);
    fetchTickets();
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !selectedTicket) return;
    await addComment(selectedTicket.id, 'Current User', newComment);
    setNewComment('');
    const refreshed = await getTickets();
    setTickets(refreshed);
    const updatedTicket = refreshed.find((t: any) => t.id === selectedTicket.id);
    if (updatedTicket) setSelectedTicket(updatedTicket);
  };

  const filteredTickets = tickets.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.ticketId.toLowerCase().includes(search.toLowerCase());
    const matchPriority = !priorityFilter || t.priority === priorityFilter;
    return matchSearch && matchPriority;
  });

  const stats = [
    { label: 'Total Tickets', value: tickets.length, color: '#2563EB' },
    { label: 'Open', value: tickets.filter(t => !['Resolved', 'Closed'].includes(t.status)).length, color: '#F59E0B' },
    { label: 'Resolved', value: tickets.filter(t => t.status === 'Resolved').length, color: '#10B981' },
    { label: 'Critical', value: tickets.filter(t => t.priority === 'Critical').length, color: '#EF4444' },
  ];

  return (
    <div>
      <Topbar title="Help Desk" subtitle="IT support ticket management and SLA tracking" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><Ticket size={18} style={{ color: s.color }} /></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div className="tabs">
            {(['kanban', 'list', 'create'] as TabType[]).map(t => (
              <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t === 'kanban' ? '📋 Kanban Board' : t === 'list' ? '📄 Ticket List' : '➕ New Ticket'}
              </div>
            ))}
          </div>
          {tab !== 'create' && (
            <div className="filter-row">
              <div style={{ position: 'relative' }}>
                <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input className="search-input" style={{ paddingLeft: 30 }} placeholder="Search tickets..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <select className="filter-select" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
                <option value="">All Priorities</option>
                <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
              </select>
            </div>
          )}
        </div>

        {/* Kanban */}
        {tab === 'kanban' && (
          <div className="kanban-board">
            {STATUS_ORDER.map(status => {
              const cols = filteredTickets.filter(t => t.status === status);
              return (
                <div key={status} className="kanban-col">
                  <div className="kanban-col-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_COLOR[status] }} />
                      <span className="kanban-col-title" style={{ color: STATUS_COLOR[status] }}>{status}</span>
                    </div>
                    <span className="kanban-count">{cols.length}</span>
                  </div>
                  {cols.map(ticket => (
                    <div key={ticket.id} className="kanban-card" onClick={() => setSelectedTicket(ticket)}>
                      <div className="kanban-card-id">{ticket.ticketId} · {ticket.category}</div>
                      <div className="kanban-card-title">{ticket.title}</div>
                      <SLATimer deadline={ticket.slaDeadline} />
                      <div className="kanban-card-meta" style={{ marginTop: 8 }}>
                        <span className={`badge ${PRIORITY_CLASS[ticket.priority]}`}>{ticket.priority}</span>
                        {ticket.comments.length > 0 && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--text-muted)' }}>
                            <MessageSquare size={10} />{ticket.comments.length}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* List */}
        {tab === 'list' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr><th>ID</th><th>Title</th><th>Requester</th><th>Assigned To</th><th>Priority</th><th>Status</th><th>SLA</th><th>Actions</th></tr></thead>
                <tbody>
                  {filteredTickets.map(t => (
                    <tr key={t.id}>
                      <td style={{ color: 'var(--accent-blue)', fontWeight: 600, fontSize: 12.5 }}>{t.ticketId}</td>
                      <td className="primary" style={{ maxWidth: 260 }}>
                        <div style={{ fontWeight: 600 }}>{t.title}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.category}</div>
                      </td>
                      <td>{t.requester}</td>
                      <td>{t.assignedTo || <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>}</td>
                      <td><span className={`badge ${PRIORITY_CLASS[t.priority]}`}>{t.priority}</span></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <div style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS_COLOR[t.status] }} />
                          <span style={{ fontSize: 12.5 }}>{t.status}</span>
                        </div>
                      </td>
                      <td><SLATimer deadline={t.slaDeadline} /></td>
                      <td>
                        <button className="btn btn-secondary btn-sm" onClick={() => setSelectedTicket(t)}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Ticket */}
        {tab === 'create' && (
          <div className="card" style={{ maxWidth: 680 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>Submit New Support Ticket</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group"><label className="form-label">Ticket Title *</label><input className="form-input" placeholder="Brief description of the issue" value={newTicket.title} onChange={e => setNewTicket(p => ({ ...p, title: e.target.value }))} /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={newTicket.category} onChange={e => setNewTicket(p => ({ ...p, category: e.target.value }))}>
                    {['Network','Email','Hardware','Software','Access','Server','Other'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Priority</label>
                  <select className="form-select" value={newTicket.priority} onChange={e => setNewTicket(p => ({ ...p, priority: e.target.value }))}>
                    <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Description *</label><textarea className="form-textarea" style={{ minHeight: 120 }} placeholder="Provide full details of the issue, steps to reproduce, error messages..." value={newTicket.description} onChange={e => setNewTicket(p => ({ ...p, description: e.target.value }))} /></div>
              <div style={{ border: '2px dashed var(--border-color)', borderRadius: 8, padding: '24px', textAlign: 'center', cursor: 'pointer' }}>
                <Paperclip size={20} style={{ color: 'var(--text-muted)', marginBottom: 8 }} />
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Drag & drop files or <span style={{ color: 'var(--accent-blue)', cursor: 'pointer' }}>browse</span></div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Supports: JPG, PNG, PDF, LOG, ZIP (max 10MB)</div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button className="btn btn-secondary" onClick={() => setTab('list')}>Cancel</button>
                <button className="btn btn-primary" onClick={handleCreateTicket}><Plus size={14} /> Submit Ticket</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="modal-overlay" onClick={() => setSelectedTicket(null)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ fontSize: 12, color: 'var(--accent-blue)', fontWeight: 600, marginBottom: 3 }}>{selectedTicket.ticketId} · {selectedTicket.category}</div>
                <div className="modal-title">{selectedTicket.title}</div>
              </div>
              <button className="modal-close" onClick={() => setSelectedTicket(null)}><X size={14} /></button>
            </div>

            <div style={{ display: 'flex', gap: 20, marginBottom: 16, flexWrap: 'wrap' }}>
              <div><div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>PRIORITY</div><span className={`badge ${PRIORITY_CLASS[selectedTicket.priority]}`}>{selectedTicket.priority}</span></div>
              <div><div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>STATUS</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_COLOR[selectedTicket.status] }} />
                  <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{selectedTicket.status}</span>
                </div>
              </div>
              <div><div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>REQUESTER</div><div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500, marginTop: 3 }}>{selectedTicket.requester}</div></div>
              <div><div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>ASSIGNED TO</div><div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500, marginTop: 3 }}>{selectedTicket.assignedTo || 'Unassigned'}</div></div>
              <div><div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>SLA DEADLINE</div><SLATimer deadline={selectedTicket.slaDeadline} /></div>
            </div>

            <div style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)', marginBottom: 20 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>DESCRIPTION</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedTicket.description}</div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>
              Comments ({selectedTicket.comments.length})
            </div>
            {selectedTicket.comments.length > 0 ? (
              <div style={{ maxHeight: 180, overflowY: 'auto', marginBottom: 14 }}>
                {selectedTicket.comments.map((c: any) => (
                  <div key={c.id} style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)', marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>{c.author}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.timestamp}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{c.content}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14, fontStyle: 'italic' }}>No comments yet.</div>
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <input className="form-input" placeholder="Add a comment..." value={newComment} onChange={e => setNewComment(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddComment()} style={{ flex: 1 }} />
              <button className="btn btn-primary" onClick={handleAddComment}><Send size={14} /></button>
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16, borderTop: '1px solid var(--border-color)', paddingTop: 14 }}>
              <button className="btn btn-secondary" onClick={() => setSelectedTicket(null)}>Close</button>
              <select className="form-select" style={{ width: 'auto', height: 36, fontSize: 13 }} value={selectedTicket.status} onChange={e => setSelectedTicket({...selectedTicket, status: e.target.value})}>
                {STATUS_ORDER.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn btn-primary" onClick={() => handleUpdateStatus(selectedTicket.status)}>Update Ticket</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
