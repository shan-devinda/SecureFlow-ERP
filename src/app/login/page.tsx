'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Lock, Mail, Eye, EyeOff, Shield, AlertCircle, Loader2, CheckCircle } from 'lucide-react';

export default function LoginPage() {
  const { login, verifyMfa, isAuthenticated } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<'login' | 'mfa'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
  const mfaRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [mfaError, setMfaError] = useState('');
  const [mfaLoading, setMfaLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) router.replace('/dashboard');
  }, [isAuthenticated, router]);

  const DEMO_ACCOUNTS = [
    { email: 'admin@company.com', role: 'System Administrator' },
    { email: 'manager@company.com', role: 'IT Manager' },
    { email: 'helpdesk@company.com', role: 'Help Desk Engineer' },
    { email: 'security@company.com', role: 'Security Analyst' },
    { email: 'employee@company.com', role: 'Employee' },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await login(email, password);
    setLoading(false);
    if (!result.success) {
      setError(result.error || 'Login failed.');
    } else if (result.requiresMfa) {
      setStep('mfa');
    } else {
      router.replace('/dashboard');
    }
  };

  const handleMfaInput = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...mfaCode];
    next[index] = value;
    setMfaCode(next);
    if (value && index < 5) mfaRefs.current[index + 1]?.focus();
    if (next.every(d => d !== '')) {
      handleMfaVerify(next.join(''));
    }
  };

  const handleMfaKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !mfaCode[index] && index > 0) {
      mfaRefs.current[index - 1]?.focus();
    }
  };

  const handleMfaVerify = async (code?: string) => {
    const finalCode = code || mfaCode.join('');
    if (finalCode.length < 6) return;
    setMfaLoading(true);
    setMfaError('');
    const ok = await verifyMfa(finalCode);
    setMfaLoading(false);
    if (ok) {
      router.replace('/dashboard');
    } else {
      setMfaError('Invalid code. Use 123456 for demo.');
      setMfaCode(['', '', '', '', '', '']);
      mfaRefs.current[0]?.focus();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" />
      <div className="auth-grid" />

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', gap: 40, alignItems: 'flex-start', maxWidth: 1000, width: '100%', padding: '0 20px' }}>

        {/* Left — branding */}
        <div style={{ flex: 1, display: 'none' }} className="auth-branding">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lock size={24} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>SecureFlow ERP</div>
              <div style={{ fontSize: 12, color: 'var(--accent-cyan)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>IT Department System</div>
            </div>
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: 16 }}>
            Centralized IT<br />Management Platform
          </h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 32 }}>
            Manage assets, help desk tickets, cybersecurity incidents, projects, and more — all from one secure, unified platform.
          </p>
          {['AES-256 Data Encryption', 'Multi-Factor Authentication', 'Role-Based Access Control', 'Complete Audit Logging'].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={12} color="#10B981" />
              </div>
              <span style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Right — form */}
        <div style={{ width: '100%', maxWidth: 420, margin: '0 auto' }}>
          <div className="auth-card">
            {step === 'login' ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg, #2563EB, #06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(37,99,235,0.4)' }}>
                    <Lock size={24} color="white" />
                  </div>
                  <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>SecureFlow ERP Login</h1>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>IT Department Management System</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        type="email"
                        className="form-input"
                        placeholder="your.email@company.com"
                        style={{ paddingLeft: 38 }}
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-input"
                        placeholder="Enter your password"
                        style={{ paddingLeft: 38, paddingRight: 38 }}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8 }}>
                      <AlertCircle size={14} color="#EF4444" />
                      <span style={{ fontSize: 13, color: '#FCA5A5' }}>{error}</span>
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', height: 44, fontSize: 14 }}>
                    {loading ? <><Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Authenticating...</> : 'Sign In Securely'}
                  </button>
                </form>

                {/* Demo accounts */}
                <div style={{ marginTop: 24, padding: '16px', background: 'rgba(37,99,235,0.07)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                    <Shield size={13} color="var(--accent-blue)" />
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Demo Accounts (Password: any 4+ chars)</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {DEMO_ACCOUNTS.map(acc => (
                      <button
                        key={acc.email}
                        type="button"
                        onClick={() => { setEmail(acc.email); setPassword('demo1234'); }}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', background: email === acc.email ? 'rgba(37,99,235,0.15)' : 'none', border: 'none', borderRadius: 6, cursor: 'pointer', transition: 'background 0.15s', width: '100%' }}
                      >
                        <span style={{ fontSize: 12, color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{acc.email}</span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{acc.role}</span>
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 8 }}>★ Accounts with MFA enabled: admin, manager, security</div>
                </div>

                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', textAlign: 'center', marginTop: 16 }}>
                  Protected by AES-256 encryption · TLS 1.3 · CSRF protection
                </div>
              </>
            ) : (
              /* MFA Step */
              <>
                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg, #F59E0B, #EF4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(245,158,11,0.35)' }}>
                    <Shield size={24} color="white" />
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>Multi-Factor Authentication</h2>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Enter the 6-digit code from your authenticator app</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
                  {mfaCode.map((digit, i) => (
                    <input
                      key={i}
                      ref={el => { mfaRefs.current[i] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleMfaInput(i, e.target.value)}
                      onKeyDown={e => handleMfaKeyDown(i, e)}
                      className="mfa-digit"
                    />
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 8, marginBottom: 16 }}>
                  <Shield size={14} color="var(--accent-blue)" />
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Demo code: <strong style={{ color: 'var(--accent-cyan)' }}>123456</strong></span>
                </div>

                {mfaError && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, marginBottom: 16 }}>
                    <AlertCircle size={14} color="#EF4444" />
                    <span style={{ fontSize: 13, color: '#FCA5A5' }}>{mfaError}</span>
                  </div>
                )}

                <button
                  onClick={() => handleMfaVerify()}
                  className="btn btn-primary"
                  disabled={mfaLoading || mfaCode.some(d => !d)}
                  style={{ width: '100%', justifyContent: 'center', height: 44, fontSize: 14, marginBottom: 12 }}
                >
                  {mfaLoading ? <><Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Verifying...</> : 'Verify & Continue'}
                </button>

                <button onClick={() => { setStep('login'); setMfaCode(['', '', '', '', '', '']); }} style={{ width: '100%', background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer', padding: '8px 0' }}>
                  ← Back to Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
