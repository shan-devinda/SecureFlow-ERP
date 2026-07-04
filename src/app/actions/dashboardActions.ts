'use server';

import { prisma } from '@/lib/prisma';

export async function getDashboardStats() {
  const [openTickets, totalAssets, activeUsers, securityAlerts, expiringLicenses, closedTickets] = await Promise.all([
    prisma.ticket.count({ where: { status: { in: ['New', 'In Progress', 'Assigned', 'Waiting'] } } }),
    prisma.asset.count(),
    prisma.user.count({ where: { status: 'Active' } }),
    prisma.securityIncident.count({ where: { status: 'Open' } }),
    prisma.license.count({ where: { status: 'Expiring Soon' } }),
    prisma.ticket.count({ where: { status: 'Closed' } }),
  ]);

  return [
    { label: 'Open Tickets', value: openTickets, trend: '+12%', up: false, href: '/helpdesk' },
    { label: 'Total Assets', value: totalAssets, trend: '+5%', up: true, href: '/assets' },
    { label: 'Active Users', value: activeUsers, trend: '+3%', up: true, href: '/users' },
    { label: 'Security Alerts', value: securityAlerts, trend: '-25%', up: true, href: '/security' },
    { label: 'Expiring Licenses', value: expiringLicenses, trend: '26 days', up: false, href: '/licenses' },
    { label: 'Server Uptime', value: '99.7%', trend: 'Excellent', up: true, href: '/network' },
    { label: 'Closed Tickets', value: closedTickets, trend: 'This month', up: true, href: '/helpdesk' },
    { label: 'Network Status', value: 'Healthy', trend: 'All systems go', up: true, href: '/network' },
  ];
}

export async function getTicketTrend() {
  // Mock trend data based on real counts would be complex, return standard mock format for charts
  return [
    { day: 'Mon', new: 12, resolved: 10 },
    { day: 'Tue', new: 19, resolved: 15 },
    { day: 'Wed', new: 15, resolved: 18 },
    { day: 'Thu', new: 22, resolved: 20 },
    { day: 'Fri', new: 14, resolved: 25 },
    { day: 'Sat', new: 5, resolved: 8 },
    { day: 'Sun', new: 8, resolved: 12 },
  ];
}

export async function getAssetDistribution() {
  const assets = await prisma.asset.findMany();
  const distribution: Record<string, number> = {};
  assets.forEach(a => {
    distribution[a.category] = (distribution[a.category] || 0) + 1;
  });
  return Object.entries(distribution).map(([name, value]) => ({ name, value }));
}

export async function getSecurityTrend() {
  return [
    { month: 'Jan', incidents: 12, blocked: 450 },
    { month: 'Feb', incidents: 8, blocked: 520 },
    { month: 'Mar', incidents: 15, blocked: 480 },
    { month: 'Apr', incidents: 5, blocked: 610 },
    { month: 'May', incidents: 9, blocked: 580 },
    { month: 'Jun', incidents: 4, blocked: 720 },
  ];
}

export async function getRecentTickets() {
  return prisma.ticket.findMany({
    take: 5,
    orderBy: { created: 'desc' },
  });
}

export async function getRecentSecurityIncidents() {
  return prisma.securityIncident.findMany({
    take: 5,
    orderBy: { date: 'desc' },
  });
}

export async function getAnnouncements() {
  return [
    { id: 1, title: 'System Maintenance scheduled for this weekend', date: '2026-07-06', type: 'maintenance' },
    { id: 2, title: 'New password policy takes effect next month', date: '2026-07-10', type: 'security' },
    { id: 3, title: 'Q2 IT All-Hands meeting materials available', date: '2026-07-02', type: 'general' },
  ];
}
