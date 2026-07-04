'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getUsers, createUser, updateUser, deleteUser } from '@/app/actions/userActions';
import { Users, Plus, Search, Filter, Edit2, Trash2, Shield, CheckCircle, XCircle, Key, Clock } from 'lucide-react';

const ROLE_COLORS: Record<string, string> = {
  'System Administrator': '#EF4444',
  'IT Manager': '#8B5CF6',
  'Help Desk Engineer': '#2563EB',
  'Network Administrator': '#10B981',
  'Security Analyst': '#F59E0B',
  'Asset Manager': '#06B6D4',
  'Employee': '#6B7280',
};

const ROLE_BG: Record<string, string> = {
  'System Administrator': 'rgba(239,68,68,0.12)',
  'IT Manager': 'rgba(139,92,246,0.12)',
  'Help Desk Engineer': 'rgba(37,99,235,0.12)',
  'Network Administrator': 'rgba(16,185,129,0.12)',
  'Security Analyst': 'rgba(245,158,11,0.12)',
  'Asset Manager': 'rgba(6,182,212,0.12)',
  'Employee': 'rgba(107,114,128,0.12)',
};

const PERMISSIONS = [
  { module: 'Dashboard', admin: true, manager: true, helpdesk: true, network: true, security: true, asset: true, employee: true },
  { module: 'User Management', admin: true, manager: true, helpdesk: false, network: false, security: false, asset: false, employee: false },
  { module: 'Asset Management', admin: true, manager: true, helpdesk: false, network: false, security: false, asset: true, employee: false },
  { module: 'Help Desk', admin: true, manager: true, helpdesk: true, network: false, security: false, asset: false, employee: true },
  { module: 'License Management', admin: true, manager: true, helpdesk: false, network: false, security: false, asset: true, employee: false },
  { module: 'Cybersecurity', admin: true, manager: true, helpdesk: false, network: true, security: true, asset: false, employee: false },
  { module: 'Network', admin: true, manager: true, helpdesk: false, network: true, security: false, asset: false, employee: false },
  { module: 'Projects', admin: true, manager: true, helpdesk: true, network: true, security: true, asset: true, employee: false },
  { module: 'Documents', admin: true, manager: true, helpdesk: true, network: true, security: true, asset: true, employee: true },
  { module: 'Procurement', admin: true, manager: true, helpdesk: false, network: false, security: false, asset: true, employee: false },
  { module: 'Reports', admin: true, manager: true, helpdesk: false, network: false, security: true, asset: false, employee: false },
  { module: 'Settings', admin: true, manager: true, helpdesk: false, network: false, security: false, asset: false, employee: false },
  { module: 'Audit Logs', admin: true, manager: false, helpdesk: false, network: false, security: true, asset: false, employee: false },
];

type TabType = 'users' | 'roles' | 'permissions' | 'history';

export default function UsersPage() {
  const [tab, setTab] = useState<TabType>('users');
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (formData: FormData) => {
    const data = {
      name: formData.get('firstName') + ' ' + formData.get('lastName'),
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      role: formData.get('role') as string,
      roleLabel: formData.get('role') as string,
      department: formData.get('department') as string,
    };
    await createUser(data);
    setShowCreateModal(false);
    fetchUsers();
  };

  const handleUpdateUser = async (formData: FormData) => {
    if (!selectedUser) return;
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      role: formData.get('role') as string,
      roleLabel: formData.get('role') as string,
      department: formData.get('department') as string,
      status: formData.get('status') as string,
    };
    await updateUser(selectedUser.id, data);
    setSelectedUser(null);
    fetchUsers();
  };

  const handleDeleteUser = async (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = !roleFilter || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const ROLES_LIST = ['System Administrator', 'IT Manager', 'Help Desk Engineer', 'Network Administrator', 'Security Analyst', 'Asset Manager', 'Employee'];
  const ROLE_HEADERS = ['admin', 'manager', 'helpdesk', 'network', 'security', 'asset', 'employee'];
  const ROLE_LABELS = ['Admin', 'Manager', 'Help Desk', 'Network', 'Security', 'Asset Mgr', 'Employee'];

  return (
    <div>
      <Topbar title="User Management" subtitle="Manage system users, roles, and permissions" />
      <div className="page-container">

        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: 24 }}>
          {[
            { label: 'Total Users', value: users.length, icon: <Users size={18} />, color: '#2563EB', bg: 'rgba(37,99,235,0.12)' },
            { label: 'Active', value: users.filter(u => u.status === 'Active').length, icon: <CheckCircle size={18} />, color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
            { label: 'MFA Enabled', value: users.filter(u => u.mfaEnabled).length, icon: <Shield size={18} />, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
            { label: 'Inactive', value: users.filter(u => u.status === 'Inactive').length, icon: <XCircle size={18} />, color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="stat-icon-wrap" style={{ background: s.bg }}>
                  <span style={{ color: s.color }}>{s.icon}</span>
                </div>
              </div>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ marginBottom: 20 }}>
          <div className="tabs">
            {(['users', 'roles', 'permissions', 'history'] as TabType[]).map(t => (
              <div key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t === 'users' ? 'Users' : t === 'roles' ? 'Role Management' : t === 'permissions' ? 'Permission Matrix' : 'Login History'}
              </div>
            ))}
          </div>
        </div>

        {tab === 'users' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: 12 }}>
              <div className="filter-row">
                <div style={{ position: 'relative' }}>
                  <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input className="search-input" style={{ paddingLeft: 32 }} placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <select className="filter-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
                  <option value="">All Roles</option>
                  {ROLES_LIST.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => setShowCreateModal(true)}>
                <Plus size={14} /> Add User
              </button>
            </div>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr>
                  <th>User</th><th>Role</th><th>Department</th><th>Status</th><th>MFA</th><th>Last Login</th><th>Actions</th>
                </tr></thead>
                <tbody>
                  {filtered.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div className="avatar" style={{ background: `linear-gradient(135deg, ${ROLE_COLORS[user.role] || '#2563EB'}, #1a1a3e)` }}>{user.avatar}</div>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</div>
                            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 600, background: ROLE_BG[user.role] || 'rgba(107,114,128,0.12)', color: ROLE_COLORS[user.role] || '#6B7280' }}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.department}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <div className="status-dot" style={{ background: user.status === 'Active' ? 'var(--accent-green)' : 'var(--accent-red)' }} />
                          <span style={{ fontSize: 12.5 }}>{user.status}</span>
                        </div>
                      </td>
                      <td>
                        {user.mfaEnabled
                          ? <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#10B981', fontSize: 12.5 }}><Shield size={12} /> Enabled</span>
                          : <span style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>Disabled</span>}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={11} />{user.lastLogin}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => setSelectedUser(user)} className="btn btn-secondary btn-sm btn-icon" title="Edit">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => handleDeleteUser(user.id)} className="btn btn-sm btn-icon" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }} title="Delete">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'roles' && (
          <div className="grid-3">
            {ROLES_LIST.map(role => (
              <div key={role} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: ROLE_BG[role], display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Shield size={18} style={{ color: ROLE_COLORS[role] }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{role}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{users.filter(u => u.role === role).length} users</div>
                  </div>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {role === 'System Administrator' && 'Full system access. Manages all users, roles, settings, and security policies.'}
                  {role === 'IT Manager' && 'Manages IT operations, approves requests, monitors SLAs, and views reports.'}
                  {role === 'Help Desk Engineer' && 'Handles support tickets, resolves incidents, and manages knowledge base.'}
                  {role === 'Network Administrator' && 'Manages network devices, IP addresses, and infrastructure monitoring.'}
                  {role === 'Security Analyst' && 'Manages cybersecurity incidents, vulnerabilities, and compliance reports.'}
                  {role === 'Asset Manager' && 'Manages hardware/software inventory, licenses, and asset lifecycle.'}
                  {role === 'Employee' && 'Submits tickets, requests software/hardware, and views assigned assets.'}
                </div>
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-color)', display: 'flex', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Edit2 size={12} /> Edit</button>
                  <button className="btn btn-secondary btn-sm"><Key size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'permissions' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Permission Matrix</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Module access by role</div>
            </div>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr>
                  <th>Module</th>
                  {ROLE_LABELS.map(r => <th key={r} style={{ textAlign: 'center' }}>{r}</th>)}
                </tr></thead>
                <tbody>
                  {PERMISSIONS.map(p => (
                    <tr key={p.module}>
                      <td className="primary" style={{ fontWeight: 600 }}>{p.module}</td>
                      {ROLE_HEADERS.map(role => (
                        <td key={role} style={{ textAlign: 'center' }}>
                          {(p as Record<string, boolean | string>)[role]
                            ? <CheckCircle size={16} color="var(--accent-green)" />
                            : <XCircle size={16} color="rgba(100,116,139,0.4)" />}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'history' && (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Login History</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Recent authentication events</div>
            </div>
            <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead><tr><th>User</th><th>Event</th><th>IP Address</th><th>Location</th><th>Device</th><th>Time</th></tr></thead>
                <tbody>
                  {[
                    { user: 'Adrian Mercer', event: 'Login (MFA)', ip: '192.168.1.45', loc: 'HQ Office', device: 'Chrome/Windows', time: '2026-07-04 08:00', ok: true },
                    { user: 'Sarah Williams', event: 'Login (MFA)', ip: '192.168.1.50', loc: 'HQ Office', device: 'Safari/macOS', time: '2026-07-04 07:45', ok: true },
                    { user: 'James Carter', event: 'Login', ip: '192.168.1.55', loc: 'HQ Office', device: 'Firefox/Windows', time: '2026-07-04 09:00', ok: true },
                    { user: 'Unknown', event: 'Failed Login', ip: '185.220.101.47', loc: 'External', device: 'Unknown', time: '2026-07-03 23:45', ok: false },
                    { user: 'Unknown', event: 'Failed Login', ip: '185.220.101.47', loc: 'External', device: 'Unknown', time: '2026-07-03 23:44', ok: false },
                    { user: 'David Kim', event: 'Login', ip: '10.20.1.5', loc: 'Remote', device: 'Chrome/Windows', time: '2026-07-04 08:55', ok: true },
                    { user: 'Marcus Thompson', event: 'Login (MFA)', ip: '192.168.1.60', loc: 'HQ Office', device: 'Edge/Windows', time: '2026-07-04 08:15', ok: true },
                  ].map((h, i) => (
                    <tr key={i}>
                      <td className="primary">{h.user}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div className="status-dot" style={{ background: h.ok ? 'var(--accent-green)' : 'var(--accent-red)' }} />
                          {h.event}
                        </div>
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12.5, color: h.ok ? 'var(--text-secondary)' : '#FCA5A5' }}>{h.ip}</td>
                      <td>{h.loc}</td>
                      <td style={{ fontSize: 12 }}>{h.device}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Create New User</div>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>✕</button>
            </div>
            <form action={handleCreateUser} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">First Name</label><input name="firstName" className="form-input" placeholder="John" required /></div>
                <div className="form-group"><label className="form-label">Last Name</label><input name="lastName" className="form-input" placeholder="Doe" required /></div>
              </div>
              <div className="form-group"><label className="form-label">Email Address</label><input name="email" className="form-input" type="email" placeholder="john.doe@company.com" required /></div>
              <div className="form-group"><label className="form-label">Phone Number</label><input name="phone" className="form-input" type="tel" placeholder="+1 555-0100" /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Role</label><select name="role" className="form-select">{ROLES_LIST.map(r => <option key={r} value={r}>{r}</option>)}</select></div>
                <div className="form-group"><label className="form-label">Department</label><select name="department" className="form-select"><option value="IT">IT</option><option value="Finance">Finance</option><option value="HR">HR</option><option value="Network">Network</option><option value="Cybersecurity">Cybersecurity</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Temporary Password</label><input className="form-input" type="password" placeholder="Auto-generated" disabled /></div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '10px 12px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 8 }}>
                <input type="checkbox" id="mfaRequired" />
                <label htmlFor="mfaRequired" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>Require Multi-Factor Authentication</label>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Edit User — {selectedUser.name}</div>
              <button className="modal-close" onClick={() => setSelectedUser(null)}>✕</button>
            </div>
            <form action={handleUpdateUser} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${ROLE_COLORS[selectedUser.role] || '#2563EB'}, #1a1a3e)` }}>{selectedUser.avatar}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{selectedUser.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedUser.email}</div>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Full Name</label><input name="name" className="form-input" defaultValue={selectedUser.name} required /></div>
              <div className="form-group"><label className="form-label">Email</label><input name="email" type="email" className="form-input" defaultValue={selectedUser.email} required /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Role</label><select name="role" className="form-select" defaultValue={selectedUser.role}>{ROLES_LIST.map(r => <option key={r} value={r}>{r}</option>)}</select></div>
                <div className="form-group"><label className="form-label">Department</label><input name="department" className="form-input" defaultValue={selectedUser.department} required /></div>
              </div>
              <div className="form-group"><label className="form-label">Status</label><select name="status" className="form-select" defaultValue={selectedUser.status}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedUser(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
