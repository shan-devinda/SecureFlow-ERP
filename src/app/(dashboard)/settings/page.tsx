'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import { useAuth, type UserRole } from '@/contexts/AuthContext';
import { Settings, Shield, User, Bell, Key, Database, Server, Lock, ChevronRight, Save } from 'lucide-react';

const ROLE_COLORS: Record<UserRole, string> = {
  admin: '#EF4444', manager: '#8B5CF6', helpdesk: '#2563EB',
  network: '#10B981', security: '#F59E0B', asset: '#06B6D4', employee: '#6B7280',
};

type TabType = 'profile' | 'security' | 'system' | 'backup' | 'policies';

export default function SettingsPage() {
  const { user, logout, switchRole } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<TabType>('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!user) return null;

  const TABS = [
    { id: 'profile', label: 'Profile', icon: <User size={15} /> },
    { id: 'security', label: 'Security', icon: <Shield size={15} /> },
    { id: 'system', label: 'System', icon: <Settings size={15} /> },
    { id: 'backup', label: 'Backup & Recovery', icon: <Database size={15} /> },
    { id: 'policies', label: 'Security Policies', icon: <Lock size={15} /> },
  ] as { id: TabType; label: string; icon: React.ReactNode }[];

  return (
    <div>
      <Topbar title="Settings" subtitle="System configuration, security policies, and account management" />
      <div className="page-container">
        <div style={{ display: 'flex', gap: 24 }}>

          {/* Sidebar tabs */}
          <div style={{ width: 220, flexShrink: 0 }}>
            <div className="card" style={{ padding: '12px' }}>
              {/* User card */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 8px 16px', borderBottom: '1px solid var(--border-color)', marginBottom: 12 }}>
                <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${ROLE_COLORS[user.role]}, #1a1a3e)` }}>{user.avatar}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{user.roleLabel}</div>
                </div>
              </div>
              {TABS.map(t => (
                <div key={t.id} className={`nav-item ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)} style={{ marginBottom: 2 }}>
                  <span style={{ color: tab === t.id ? 'var(--accent-blue)' : 'var(--text-muted)' }}>{t.icon}</span>
                  {t.label}
                  <ChevronRight size={12} style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1 }}>

            {tab === 'profile' && (
              <div className="card">
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 22 }}>Profile Settings</div>
                <div style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'center' }}>
                  <div className="avatar" style={{ width: 60, height: 60, fontSize: 18, borderRadius: 14, background: `linear-gradient(135deg, ${ROLE_COLORS[user.role]}, #1a1a3e)` }}>{user.avatar}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{user.email}</div>
                    <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}>Change Avatar</button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="grid-2">
                    <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" defaultValue={user.name} /></div>
                    <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" defaultValue={user.email} /></div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" placeholder="+1 555-0000" /></div>
                    <div className="form-group"><label className="form-label">Department</label><input className="form-input" defaultValue={user.department} disabled style={{ opacity: 0.6 }} /></div>
                  </div>
                  <div className="form-group"><label className="form-label">Role</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 40, padding: '0 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-color)', borderRadius: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: ROLE_COLORS[user.role] }} />
                      <span style={{ fontSize: 14, color: ROLE_COLORS[user.role], fontWeight: 600 }}>{user.roleLabel}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>Managed by Admin</span>
                    </div>
                  </div>
                  <div className="form-group"><label className="form-label">Timezone</label>
                    <select className="form-select">
                      <option>UTC+05:30 (IST - Indian Standard Time)</option>
                      <option>UTC+00:00 (GMT)</option>
                      <option>UTC-05:00 (EST)</option>
                      <option>UTC-08:00 (PST)</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 8, borderTop: '1px solid var(--border-color)' }}>
                    <button className="btn btn-primary" onClick={handleSave}>
                      {saved ? <><span>✓</span> Saved!</> : <><Save size={14} /> Save Changes</>}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'security' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card">
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 18 }}>Password Management</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="form-group"><label className="form-label">Current Password</label><input type="password" className="form-input" placeholder="Enter current password" /></div>
                    <div className="form-group"><label className="form-label">New Password</label><input type="password" className="form-input" placeholder="Min. 12 chars, uppercase, lowercase, number, symbol" /></div>
                    <div className="form-group"><label className="form-label">Confirm New Password</label><input type="password" className="form-input" placeholder="Repeat new password" /></div>
                    <div style={{ padding: '10px 14px', background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>Password Requirements (Argon2 hashed):</div>
                      {['Minimum 12 characters', 'Uppercase and lowercase letters', 'At least one number', 'At least one special character', 'Cannot reuse last 5 passwords'].map(r => (
                        <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                          <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-blue)' }} />
                          {r}
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-primary" style={{ alignSelf: 'flex-end' }}><Key size={14} /> Update Password</button>
                  </div>
                </div>

                <div className="card">
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Multi-Factor Authentication</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>TOTP Authenticator App</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Google Authenticator, Authy, or similar</div>
                    </div>
                    <span className={`badge ${user.mfaEnabled ? 'badge-active' : 'badge-inactive'}`}>{user.mfaEnabled ? 'Enabled' : 'Disabled'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>Backup Recovery Codes</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>10 single-use emergency codes</div>
                    </div>
                    <button className="btn btn-secondary btn-sm">Generate Codes</button>
                  </div>
                </div>

                <div className="card">
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Active Sessions</div>
                  {[
                    { device: 'Chrome on Windows 11', ip: '192.168.1.45', location: 'HQ Office', time: 'Current session', current: true },
                    { device: 'Edge on Windows 11', ip: '10.20.1.5', location: 'Remote', time: '2026-07-03 16:30', current: false },
                  ].map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: s.current ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Server size={15} color={s.current ? '#10B981' : 'var(--text-muted)'} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.device} {s.current && <span style={{ fontSize: 10.5, background: 'rgba(16,185,129,0.15)', color: '#10B981', padding: '1px 6px', borderRadius: 10, marginLeft: 6 }}>Current</span>}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.ip} · {s.location} · {s.time}</div>
                      </div>
                      {!s.current && <button className="btn btn-sm btn-danger">Revoke</button>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'system' && (
              <div className="card">
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>System Configuration</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { label: 'Organization Name', value: 'TechCorp IT Department', type: 'text' },
                    { label: 'System Timezone', value: 'UTC+05:30 (IST)', type: 'select' },
                    { label: 'Session Timeout (minutes)', value: '30', type: 'number' },
                    { label: 'Max Login Attempts', value: '5', type: 'number' },
                    { label: 'Account Lockout Duration (minutes)', value: '15', type: 'number' },
                    { label: 'Password Expiry (days)', value: '90', type: 'number' },
                    { label: 'Backup Retention (days)', value: '30', type: 'number' },
                  ].map(f => (
                    <div key={f.label} className="form-group">
                      <label className="form-label">{f.label}</label>
                      <input type={f.type} className="form-input" defaultValue={f.value} />
                    </div>
                  ))}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                    {[
                      ['Enable Email Notifications', true],
                      ['Enable SMS Alerts for Critical Events', false],
                      ['Enforce MFA for All Admin Accounts', true],
                      ['Enable Audit Logging', true],
                      ['Enable Automatic Security Scans', true],
                      ['Maintenance Mode', false],
                    ].map(([label, on]) => (
                      <div key={label as string} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                        <span style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{label}</span>
                        <div style={{ width: 40, height: 22, borderRadius: 11, background: on ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)', position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}>
                          <div style={{ position: 'absolute', width: 16, height: 16, borderRadius: '50%', background: 'white', top: 3, left: on ? 20 : 3, transition: 'left 0.2s' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                    <button className="btn btn-secondary">Reset to Defaults</button>
                    <button className="btn btn-primary" onClick={handleSave}>{saved ? '✓ Saved!' : 'Save Settings'}</button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'backup' && (
              <div className="card">
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>Backup & Disaster Recovery</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ padding: '14px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10 }}>
                    <div style={{ fontSize: 12.5, color: '#10B981', fontWeight: 700, marginBottom: 4 }}>✓ Last Backup Successful</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>2026-07-04 02:00 AM · Size: 4.2 GB · AES-256 Encrypted</div>
                  </div>
                  <div className="grid-2">
                    {[
                      { label: 'Backup Frequency', value: 'Daily (2:00 AM)' },
                      { label: 'Retention Policy', value: '30 days rolling' },
                      { label: 'Backup Destination', value: 'Azure Blob Storage (encrypted)' },
                      { label: 'RTO Target', value: '4 hours' },
                      { label: 'RPO Target', value: '1 hour' },
                      { label: 'Last DR Test', value: '2026-05-15' },
                    ].map(({ label, value }) => (
                      <div key={label} style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>{label}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-primary"><Database size={14} /> Run Backup Now</button>
                    <button className="btn btn-secondary">Test DR Procedure</button>
                    <button className="btn btn-secondary">View Backup History</button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'policies' && (
              <div className="card">
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>Security Policy Configuration</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { title: 'Password Policy', items: [['Minimum Length', '12 characters'], ['Complexity', 'Upper + Lower + Number + Symbol'], ['History', 'Last 5 passwords'], ['Expiry', '90 days'], ['Lockout Threshold', '5 attempts']] },
                    { title: 'Access Control', items: [['MFA Enforcement', 'Admin and Security roles (required)'], ['Session Timeout', '30 minutes idle'], ['Remote Access', 'VPN required'], ['Principle', 'Least Privilege (RBAC)']] },
                    { title: 'Data Protection', items: [['Data Encryption at Rest', 'AES-256'], ['Data in Transit', 'TLS 1.3'], ['File Upload Validation', 'Enabled - malware scan'], ['Log Retention', '12 months']] },
                  ].map(section => (
                    <div key={section.title}>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--accent-blue)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Shield size={14} />{section.title}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {section.items.map(([label, value]) => (
                          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
                            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
                            <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button className="btn btn-secondary">Export Policy Document</button>
                    <button className="btn btn-primary">Update Policies</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
