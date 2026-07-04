'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import type { UserRole } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, Package, Ticket, Shield, FolderOpen,
  ShoppingCart, BarChart3, Bell, Settings, LogOut, Wifi,
  Key, Briefcase, ChevronRight, Lock
} from 'lucide-react';

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', icon: <LayoutDashboard size={16} />, label: 'Dashboard', roles: ['admin', 'manager', 'helpdesk', 'network', 'security', 'asset', 'employee'] },
  { href: '/users', icon: <Users size={16} />, label: 'User Management', roles: ['admin', 'manager'] },
  { href: '/assets', icon: <Package size={16} />, label: 'Asset Management', roles: ['admin', 'manager', 'asset', 'employee'] },
  { href: '/helpdesk', icon: <Ticket size={16} />, label: 'Help Desk', badge: 6, roles: ['admin', 'manager', 'helpdesk', 'employee'] },
  { href: '/licenses', icon: <Key size={16} />, label: 'License Management', roles: ['admin', 'manager', 'asset'] },
  { href: '/security', icon: <Shield size={16} />, label: 'Cybersecurity', badge: 2, roles: ['admin', 'manager', 'security', 'network'] },
  { href: '/network', icon: <Wifi size={16} />, label: 'Network', roles: ['admin', 'manager', 'network'] },
  { href: '/projects', icon: <Briefcase size={16} />, label: 'Projects', roles: ['admin', 'manager', 'helpdesk', 'security', 'network', 'asset'] },
  { href: '/documents', icon: <FolderOpen size={16} />, label: 'Documents', roles: ['admin', 'manager', 'helpdesk', 'network', 'security', 'asset', 'employee'] },
  { href: '/procurement', icon: <ShoppingCart size={16} />, label: 'Procurement', roles: ['admin', 'manager', 'asset'] },
  { href: '/reports', icon: <BarChart3 size={16} />, label: 'Reports', roles: ['admin', 'manager', 'security'] },
  { href: '/notifications', icon: <Bell size={16} />, label: 'Notifications', roles: ['admin', 'manager', 'helpdesk', 'network', 'security', 'asset', 'employee'] },
  { href: '/settings', icon: <Settings size={16} />, label: 'Settings', roles: ['admin', 'manager'] },
];

const ROLE_COLORS: Record<UserRole, string> = {
  admin: '#EF4444',
  manager: '#8B5CF6',
  helpdesk: '#2563EB',
  network: '#10B981',
  security: '#F59E0B',
  asset: '#06B6D4',
  employee: '#6B7280',
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const visibleItems = NAV_ITEMS.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Lock size={18} color="white" />
        </div>
        <div className="logo-text">
          <h1>SecureFlow ERP</h1>
          <p>IT Department</p>
        </div>
      </div>

      <div className="sidebar-section" style={{ flex: 1 }}>
        <div className="sidebar-section-label">Navigation</div>
        {visibleItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} className={`nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon" style={{ color: isActive ? undefined : 'var(--text-muted)' }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.badge && (
                <span className="nav-badge">{item.badge}</span>
              )}
              {isActive && <ChevronRight size={12} style={{ marginLeft: 'auto', color: 'var(--accent-blue)' }} />}
            </Link>
          );
        })}
      </div>

      <div className="sidebar-footer">
        {user && (
          <>
            <div className="user-card" onClick={() => router.push('/settings')}>
              <div className="avatar" style={{ background: `linear-gradient(135deg, ${ROLE_COLORS[user.role]}, #1a1a3e)` }}>
                {user.avatar}
              </div>
              <div className="user-info">
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.roleLabel}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '8px 10px', marginTop: 8, background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer', borderRadius: 6, transition: 'all 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-red)'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.08)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
