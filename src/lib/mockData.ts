export const mockUsers = [
  { id: '1', name: 'Adrian Mercer', email: 'admin@company.com', role: 'System Administrator', roleId: 'admin', department: 'IT', status: 'Active', lastLogin: '2026-07-04 08:00', avatar: 'AM', phone: '+1 555-0101', mfaEnabled: true },
  { id: '2', name: 'Sarah Williams', email: 'manager@company.com', role: 'IT Manager', roleId: 'manager', department: 'IT', status: 'Active', lastLogin: '2026-07-04 07:45', avatar: 'SW', phone: '+1 555-0102', mfaEnabled: true },
  { id: '3', name: 'James Carter', email: 'helpdesk@company.com', role: 'Help Desk Engineer', roleId: 'helpdesk', department: 'IT Support', status: 'Active', lastLogin: '2026-07-04 09:00', avatar: 'JC', phone: '+1 555-0103', mfaEnabled: false },
  { id: '4', name: 'Lisa Chen', email: 'network@company.com', role: 'Network Administrator', roleId: 'network', department: 'Network', status: 'Active', lastLogin: '2026-07-03 16:30', avatar: 'LC', phone: '+1 555-0104', mfaEnabled: false },
  { id: '5', name: 'Marcus Thompson', email: 'security@company.com', role: 'Security Analyst', roleId: 'security', department: 'Cybersecurity', status: 'Active', lastLogin: '2026-07-04 08:15', avatar: 'MT', phone: '+1 555-0105', mfaEnabled: true },
  { id: '6', name: 'Emily Rodriguez', email: 'asset@company.com', role: 'Asset Manager', roleId: 'asset', department: 'IT', status: 'Active', lastLogin: '2026-07-03 14:00', avatar: 'ER', phone: '+1 555-0106', mfaEnabled: false },
  { id: '7', name: 'David Kim', email: 'employee@company.com', role: 'Employee', roleId: 'employee', department: 'Finance', status: 'Active', lastLogin: '2026-07-04 08:55', avatar: 'DK', phone: '+1 555-0107', mfaEnabled: false },
  { id: '8', name: 'Rachel Foster', email: 'rachel.f@company.com', role: 'Employee', roleId: 'employee', department: 'HR', status: 'Inactive', lastLogin: '2026-06-28 10:00', avatar: 'RF', phone: '+1 555-0108', mfaEnabled: false },
  { id: '9', name: 'Daniel Park', email: 'daniel.p@company.com', role: 'Help Desk Engineer', roleId: 'helpdesk', department: 'IT Support', status: 'Active', lastLogin: '2026-07-04 08:40', avatar: 'DP', phone: '+1 555-0109', mfaEnabled: false },
  { id: '10', name: 'Priya Sharma', email: 'priya.s@company.com', role: 'Security Analyst', roleId: 'security', department: 'Cybersecurity', status: 'Active', lastLogin: '2026-07-04 09:10', avatar: 'PS', phone: '+1 555-0110', mfaEnabled: true },
];

export const mockAssets = [
  { id: 'AST-001', name: 'Dell Latitude 5540', category: 'Laptop', assignedTo: 'David Kim', department: 'Finance', status: 'In Use', warranty: '2027-06-15', ip: '192.168.1.101', serial: 'DL55401234', vendor: 'Dell Inc.', purchaseDate: '2024-06-15', value: 1200, notes: 'Company standard laptop' },
  { id: 'AST-002', name: 'HP ProDesk 600 G9', category: 'Desktop', assignedTo: 'Rachel Foster', department: 'HR', status: 'In Use', warranty: '2026-08-20', ip: '192.168.1.102', serial: 'HP6009001', vendor: 'HP Inc.', purchaseDate: '2023-08-20', value: 950, notes: '' },
  { id: 'AST-003', name: 'Cisco Catalyst 9300', category: 'Switch', assignedTo: null, department: 'Network', status: 'Available', warranty: '2028-01-10', ip: '10.0.0.1', serial: 'CC930056789', vendor: 'Cisco Systems', purchaseDate: '2025-01-10', value: 8500, notes: 'Core switch, Server Room A' },
  { id: 'AST-004', name: 'Dell PowerEdge R750', category: 'Server', assignedTo: null, department: 'IT', status: 'In Use', warranty: '2029-03-22', ip: '10.0.0.10', serial: 'DPR750ABC', vendor: 'Dell Inc.', purchaseDate: '2026-03-22', value: 12000, notes: 'Primary application server' },
  { id: 'AST-005', name: 'Fortinet FortiGate 100F', category: 'Firewall', assignedTo: null, department: 'Cybersecurity', status: 'In Use', warranty: '2027-11-30', ip: '10.0.0.254', serial: 'FTG100F001', vendor: 'Fortinet', purchaseDate: '2024-11-30', value: 6500, notes: 'Perimeter firewall' },
  { id: 'AST-006', name: 'MacBook Pro 14"', category: 'Laptop', assignedTo: 'Sarah Williams', department: 'IT', status: 'In Use', warranty: '2025-12-01', ip: '192.168.1.103', serial: 'MBP14001', vendor: 'Apple Inc.', purchaseDate: '2022-12-01', value: 2499, notes: '' },
  { id: 'AST-007', name: 'Canon imageRUNNER 1643', category: 'Printer', assignedTo: null, department: 'HR', status: 'Maintenance', warranty: '2026-05-15', ip: '192.168.1.200', serial: 'CIR164301', vendor: 'Canon', purchaseDate: '2023-05-15', value: 800, notes: 'Under maintenance - toner issue' },
  { id: 'AST-008', name: 'iPhone 14 Pro', category: 'Mobile Device', assignedTo: 'Lisa Chen', department: 'Network', status: 'In Use', warranty: '2025-09-10', ip: null, serial: 'IP14P001', vendor: 'Apple Inc.', purchaseDate: '2022-09-10', value: 1099, notes: 'Corporate mobile' },
  { id: 'AST-009', name: 'Cisco ASA 5508-X', category: 'Firewall', assignedTo: null, department: 'Network', status: 'Available', warranty: '2026-03-15', ip: '10.0.0.253', serial: 'ASA5508X001', vendor: 'Cisco Systems', purchaseDate: '2023-03-15', value: 4200, notes: 'Secondary firewall, standby' },
  { id: 'AST-010', name: 'HP LaserJet Pro 4301', category: 'Printer', assignedTo: null, department: 'Finance', status: 'In Use', warranty: '2027-08-22', ip: '192.168.1.201', serial: 'HPLJ4301A', vendor: 'HP Inc.', purchaseDate: '2024-08-22', value: 650, notes: '' },
  { id: 'AST-011', name: 'Samsung Galaxy S24', category: 'Mobile Device', assignedTo: 'Marcus Thompson', department: 'Cybersecurity', status: 'In Use', warranty: '2027-02-01', ip: null, serial: 'SGS24001', vendor: 'Samsung', purchaseDate: '2025-02-01', value: 899, notes: 'Security team device' },
  { id: 'AST-012', name: 'APC Smart-UPS 1500', category: 'UPS', assignedTo: null, department: 'IT', status: 'In Use', warranty: '2027-05-10', ip: null, serial: 'APC150001', vendor: 'APC by Schneider', purchaseDate: '2024-05-10', value: 700, notes: 'Server room backup power' },
];

export const mockTickets = [
  { id: 'TKT-1001', title: 'Cannot connect to VPN', requester: 'David Kim', assignedTo: 'James Carter', priority: 'High', status: 'In Progress', category: 'Network', created: '2026-07-04 07:30', slaDeadline: '2026-07-04 15:30', description: 'User unable to authenticate via GlobalProtect VPN from home network. Error: "Authentication failed, please check your credentials."', comments: [{ id: 'c1', author: 'James Carter', content: 'Checking VPN gateway logs. Will update shortly.', timestamp: '2026-07-04 08:00' }] },
  { id: 'TKT-1002', title: 'Email not syncing on mobile', requester: 'Rachel Foster', assignedTo: 'James Carter', priority: 'Medium', status: 'New', category: 'Email', created: '2026-07-04 08:15', slaDeadline: '2026-07-05 08:15', description: 'Outlook mobile app stopped syncing after iOS 18.2 update. Device: iPhone 14 Pro, iOS 18.2.1.', comments: [] },
  { id: 'TKT-1003', title: 'Request new software - Adobe CC', requester: 'David Kim', assignedTo: null, priority: 'Low', status: 'Waiting', category: 'Software', created: '2026-07-03 14:00', slaDeadline: '2026-07-07 14:00', description: 'Finance team needs Adobe Creative Cloud for presentation design. Requires manager approval.', comments: [] },
  { id: 'TKT-1004', title: 'Server disk usage critical', requester: 'System Alert', assignedTo: 'Lisa Chen', priority: 'Critical', status: 'Assigned', category: 'Server', created: '2026-07-04 06:00', slaDeadline: '2026-07-04 10:00', description: 'Primary file server (AST-004) reached 95% disk utilization. Immediate action required to prevent service disruption.', comments: [{ id: 'c2', author: 'System', content: 'Auto-alert triggered at 95% threshold.', timestamp: '2026-07-04 06:00' }] },
  { id: 'TKT-1005', title: 'Password reset request', requester: 'Emily Rodriguez', assignedTo: 'James Carter', priority: 'Medium', status: 'Resolved', category: 'Access', created: '2026-07-03 10:00', slaDeadline: '2026-07-03 14:00', description: 'User locked out after multiple failed login attempts. Account locked by system policy.', comments: [{ id: 'c3', author: 'James Carter', content: 'Password reset completed. User notified via email.', timestamp: '2026-07-03 10:45' }] },
  { id: 'TKT-1006', title: 'Printer not working - Floor 3', requester: 'Finance Team', assignedTo: 'James Carter', priority: 'Low', status: 'Closed', category: 'Hardware', created: '2026-07-02 09:00', slaDeadline: '2026-07-04 09:00', description: 'Canon imageRUNNER 1643 offline on Floor 3. Toner may need replacement.', comments: [] },
  { id: 'TKT-1007', title: 'Network drive not accessible', requester: 'Daniel Park', assignedTo: 'Lisa Chen', priority: 'High', status: 'In Progress', category: 'Network', created: '2026-07-04 09:30', slaDeadline: '2026-07-04 17:30', description: 'Finance department cannot access \\\\fileserver\\finance share. Error 0x80004005.', comments: [] },
  { id: 'TKT-1008', title: 'Request laptop replacement', requester: 'Priya Sharma', assignedTo: null, priority: 'Medium', status: 'New', category: 'Hardware', created: '2026-07-04 10:00', slaDeadline: '2026-07-07 10:00', description: 'Current laptop is 4 years old, performance degraded. Requesting replacement as per IT policy.', comments: [] },
];

export const mockLicenses = [
  { id: 'LIC-001', software: 'Microsoft Office 365', vendor: 'Microsoft', type: 'Subscription', totalSeats: 100, usedSeats: 87, expiryDate: '2026-12-31', cost: 12000, status: 'Active' },
  { id: 'LIC-002', software: 'Adobe Creative Cloud', vendor: 'Adobe', type: 'Subscription', totalSeats: 10, usedSeats: 9, expiryDate: '2026-08-15', cost: 5400, status: 'Expiring Soon' },
  { id: 'LIC-003', software: 'AutoCAD 2025', vendor: 'Autodesk', type: 'Perpetual', totalSeats: 5, usedSeats: 3, expiryDate: '2027-03-01', cost: 8750, status: 'Active' },
  { id: 'LIC-004', software: 'Kaspersky Endpoint Security', vendor: 'Kaspersky', type: 'Annual', totalSeats: 200, usedSeats: 156, expiryDate: '2026-07-30', cost: 4000, status: 'Expiring Soon' },
  { id: 'LIC-005', software: 'Zoom Business', vendor: 'Zoom', type: 'Subscription', totalSeats: 50, usedSeats: 45, expiryDate: '2026-11-01', cost: 3600, status: 'Active' },
  { id: 'LIC-006', software: 'Slack Pro', vendor: 'Slack', type: 'Monthly', totalSeats: 75, usedSeats: 72, expiryDate: '2026-08-01', cost: 2250, status: 'Active' },
  { id: 'LIC-007', software: 'GitHub Enterprise', vendor: 'GitHub', type: 'Annual', totalSeats: 25, usedSeats: 18, expiryDate: '2027-01-15', cost: 6250, status: 'Active' },
  { id: 'LIC-008', software: 'JetBrains All Products', vendor: 'JetBrains', type: 'Annual', totalSeats: 8, usedSeats: 7, expiryDate: '2026-09-30', cost: 1840, status: 'Active' },
];

export const mockSecurityIncidents = [
  { id: 'SEC-001', title: 'Phishing Email Campaign Detected', severity: 'High', status: 'Investigating', reportedBy: 'Marcus Thompson', date: '2026-07-04 07:00', affected: '15 users', description: 'Mass phishing attempt targeting finance department employees. Spoofed domain "payroll-portal.company.net" used.' },
  { id: 'SEC-002', title: 'Unauthorized SSH Access Attempt', severity: 'Critical', status: 'Contained', reportedBy: 'System IDS', date: '2026-07-03 23:45', affected: 'Web Server #2', description: 'Brute-force SSH attack from external IP 185.220.101.47 blocked after 342 failed attempts. IP banned at firewall level.' },
  { id: 'SEC-003', title: 'Outdated SSL Certificate', severity: 'Medium', status: 'Resolved', reportedBy: 'Marcus Thompson', date: '2026-07-02 10:30', affected: 'Intranet Portal', description: 'SSL certificate expired on internal portal causing browser warnings. Renewed 2048-bit cert applied and tested.' },
  { id: 'SEC-004', title: 'Malware Detected on Workstation', severity: 'High', status: 'Resolved', reportedBy: 'Kaspersky Alert', date: '2026-07-01 14:00', affected: 'WS-HR-004', description: 'Trojan.GenericKD.72145 variant quarantined on HR workstation. Drive scanned, no lateral movement detected.' },
  { id: 'SEC-005', title: 'Weak Password Policy Violation', severity: 'Low', status: 'Closed', reportedBy: 'Priya Sharma', date: '2026-06-28 11:00', affected: '3 accounts', description: 'Audit identified 3 user accounts with passwords below minimum complexity requirements. Accounts forced to reset.' },
];

export const mockVulnerabilities = [
  { id: 'VUL-001', title: 'CVE-2026-12345 — OpenSSL RCE', system: 'Web Server #1', cvss: 9.8, severity: 'Critical', status: 'Open', discovered: '2026-07-01', owner: 'Marcus Thompson' },
  { id: 'VUL-002', title: 'CVE-2025-99012 — Apache Log4Shell', system: 'App Server', cvss: 10.0, severity: 'Critical', status: 'Patched', discovered: '2026-06-15', owner: 'Priya Sharma' },
  { id: 'VUL-003', title: 'CVE-2026-44301 — SMB Null Session', system: 'File Server', cvss: 6.5, severity: 'Medium', status: 'In Review', discovered: '2026-07-03', owner: 'Marcus Thompson' },
  { id: 'VUL-004', title: 'Unpatched Windows Server 2019', system: 'DC-01', cvss: 7.2, severity: 'High', status: 'Open', discovered: '2026-07-02', owner: 'Lisa Chen' },
  { id: 'VUL-005', title: 'Default SNMP Community String', system: 'Cisco Catalyst 9300', cvss: 5.3, severity: 'Medium', status: 'Open', discovered: '2026-07-04', owner: 'Lisa Chen' },
];

export const mockProjects = [
  { id: 'PRJ-001', name: 'Network Infrastructure Upgrade', manager: 'Sarah Williams', status: 'In Progress', priority: 'High', progress: 65, startDate: '2026-05-01', endDate: '2026-09-30', team: ['Lisa Chen', 'James Carter'], milestones: ['Design Complete ✓', 'Procurement Done ✓', 'Installation In Progress', 'Testing Pending', 'Go-Live Pending'], description: 'Complete overhaul of core network infrastructure including new switches, routers, and cabling across all floors.' },
  { id: 'PRJ-002', name: 'ERP System Deployment', manager: 'Sarah Williams', status: 'In Progress', priority: 'Critical', progress: 40, startDate: '2026-06-01', endDate: '2026-12-31', team: ['Marcus Thompson', 'Emily Rodriguez', 'Adrian Mercer'], milestones: ['Requirements Gathered ✓', 'Frontend Development ✓', 'Backend Development', 'Integration Testing', 'UAT', 'Go-Live'], description: 'Enterprise-wide ERP system deployment for IT department operations management.' },
  { id: 'PRJ-003', name: 'Security Awareness Training', manager: 'Marcus Thompson', status: 'Completed', priority: 'Medium', progress: 100, startDate: '2026-04-01', endDate: '2026-06-30', team: ['Marcus Thompson', 'Priya Sharma'], milestones: ['Training Materials ✓', 'Sessions Conducted ✓', 'Assessment Done ✓'], description: 'Company-wide cybersecurity awareness training program covering phishing, social engineering, and data handling.' },
  { id: 'PRJ-004', name: 'Cloud Migration Phase 1', manager: 'Lisa Chen', status: 'Planning', priority: 'High', progress: 10, startDate: '2026-08-01', endDate: '2027-03-31', team: ['Lisa Chen', 'James Carter', 'Emily Rodriguez', 'Adrian Mercer'], milestones: ['Assessment Pending', 'Architecture Design', 'Pilot Migration', 'Full Migration', 'Cutover'], description: 'Migration of on-premise workloads to Azure cloud platform. Phase 1 covers file servers and email.' },
  { id: 'PRJ-005', name: 'ISO 27001 Certification', manager: 'Marcus Thompson', status: 'In Progress', priority: 'High', progress: 55, startDate: '2026-01-01', endDate: '2026-10-31', team: ['Marcus Thompson', 'Priya Sharma', 'Sarah Williams'], milestones: ['Gap Analysis ✓', 'Policy Development ✓', 'Implementation ✓', 'Internal Audit In Progress', 'External Audit Pending'], description: 'Achieving ISO 27001 certification for the organization\'s information security management system.' },
];

export const mockDocuments = [
  { id: 'DOC-001', title: 'Network Security Policy v2.1', category: 'Policy', uploadedBy: 'Marcus Thompson', date: '2026-06-15', size: '2.4 MB', status: 'Approved', version: 'v2.1', description: 'Comprehensive network security policy covering access controls, monitoring, and incident response.' },
  { id: 'DOC-002', title: 'IT Asset Management SOP', category: 'SOP', uploadedBy: 'Emily Rodriguez', date: '2026-05-20', size: '1.1 MB', status: 'Approved', version: 'v1.3', description: 'Standard operating procedure for IT asset lifecycle management from procurement to disposal.' },
  { id: 'DOC-003', title: 'Disaster Recovery Plan 2026', category: 'DR Plan', uploadedBy: 'Sarah Williams', date: '2026-04-01', size: '5.8 MB', status: 'Approved', version: 'v3.0', description: 'Updated disaster recovery plan with RTO/RPO targets and recovery procedures for all critical systems.' },
  { id: 'DOC-004', title: 'Server Room Network Diagram', category: 'Network Diagram', uploadedBy: 'Lisa Chen', date: '2026-07-01', size: '3.2 MB', status: 'Pending Review', version: 'v1.0', description: 'Physical and logical network diagrams for the primary server room.' },
  { id: 'DOC-005', title: 'Employee IT Handbook', category: 'User Manual', uploadedBy: 'James Carter', date: '2026-03-10', size: '0.9 MB', status: 'Approved', version: 'v2.0', description: 'Employee guide covering IT policies, acceptable use, help desk procedures, and security guidelines.' },
  { id: 'DOC-006', title: 'Password Policy v3.0', category: 'Policy', uploadedBy: 'Marcus Thompson', date: '2026-07-01', size: '0.4 MB', status: 'Approved', version: 'v3.0', description: 'Updated password complexity, rotation, and MFA requirements policy.' },
  { id: 'DOC-007', title: 'Penetration Test Report Q2 2026', category: 'Security Report', uploadedBy: 'Priya Sharma', date: '2026-06-30', size: '8.1 MB', status: 'Approved', version: 'v1.0', description: 'External penetration test findings, CVSS scores, and remediation recommendations.' },
];

export const mockProcurement = [
  { id: 'PO-001', item: '10x Dell Latitude 5540 Laptops', requestedBy: 'Emily Rodriguez', vendor: 'Dell Inc.', amount: 12000, status: 'Approved', date: '2026-07-01', deliveryDate: '2026-07-20', approvedBy: 'Sarah Williams' },
  { id: 'PO-002', item: 'Cisco Catalyst 9200 Switch', requestedBy: 'Lisa Chen', vendor: 'Cisco Systems', amount: 4500, status: 'Pending Approval', date: '2026-07-03', deliveryDate: null, approvedBy: null },
  { id: 'PO-003', item: 'UPS Battery Backup x5', requestedBy: 'James Carter', vendor: 'APC by Schneider', amount: 2750, status: 'Delivered', date: '2026-06-15', deliveryDate: '2026-06-28', approvedBy: 'Sarah Williams' },
  { id: 'PO-004', item: 'Kaspersky License Renewal (200 seats)', requestedBy: 'Marcus Thompson', vendor: 'Kaspersky', amount: 4000, status: 'Approved', date: '2026-07-02', deliveryDate: '2026-07-30', approvedBy: 'Sarah Williams' },
  { id: 'PO-005', item: 'HP Color LaserJet Pro M479', requestedBy: 'Rachel Foster', vendor: 'HP Inc.', amount: 750, status: 'Rejected', date: '2026-06-20', deliveryDate: null, approvedBy: 'Sarah Williams' },
  { id: 'PO-006', item: 'External SSD Storage 5x 2TB', requestedBy: 'Adrian Mercer', vendor: 'Samsung', amount: 600, status: 'Delivered', date: '2026-06-10', deliveryDate: '2026-06-18', approvedBy: 'Sarah Williams' },
];

export const mockNotifications = [
  { id: '1', title: 'License Expiring Soon', message: 'Adobe Creative Cloud expires in 42 days', type: 'warning', time: '10 min ago', read: false },
  { id: '2', title: 'Critical Ticket Assigned', message: 'TKT-1004: Server disk usage critical assigned to you', type: 'error', time: '1 hour ago', read: false },
  { id: '3', title: 'New Security Incident', message: 'SEC-001: Phishing campaign detected — 15 users affected', type: 'error', time: '2 hours ago', read: false },
  { id: '4', title: 'Asset Assignment', message: 'AST-001 Dell Latitude assigned to David Kim', type: 'info', time: '3 hours ago', read: true },
  { id: '5', title: 'Purchase Order Approved', message: 'PO-001: 10x Dell Latitude 5540 approved by Sarah Williams', type: 'success', time: '4 hours ago', read: true },
  { id: '6', title: 'Password Reset Request', message: 'User Rachel Foster requested password reset', type: 'info', time: '5 hours ago', read: true },
  { id: '7', title: 'License Expiring Soon', message: 'Kaspersky Endpoint Security expires in 26 days', type: 'warning', time: '6 hours ago', read: true },
];

export const mockDashboardStats = {
  openTickets: 23,
  closedTickets: 187,
  totalAssets: 342,
  activeUsers: 156,
  securityAlerts: 4,
  expiringLicenses: 3,
  serverUptime: 99.7,
  networkStatus: 'Healthy',
};

export const mockTicketTrend = [
  { month: 'Jan', open: 45, closed: 38 },
  { month: 'Feb', open: 52, closed: 49 },
  { month: 'Mar', open: 38, closed: 41 },
  { month: 'Apr', open: 61, closed: 55 },
  { month: 'May', open: 43, closed: 48 },
  { month: 'Jun', open: 56, closed: 52 },
  { month: 'Jul', open: 23, closed: 18 },
];

export const mockAssetDistribution = [
  { name: 'Laptops', value: 145, color: '#2563EB' },
  { name: 'Desktops', value: 87, color: '#06B6D4' },
  { name: 'Servers', value: 24, color: '#8B5CF6' },
  { name: 'Network', value: 38, color: '#10B981' },
  { name: 'Mobile', value: 31, color: '#F59E0B' },
  { name: 'Other', value: 17, color: '#EF4444' },
];

export const mockSecurityTrend = [
  { month: 'Jan', incidents: 3, vulnerabilities: 12 },
  { month: 'Feb', incidents: 5, vulnerabilities: 8 },
  { month: 'Mar', incidents: 2, vulnerabilities: 15 },
  { month: 'Apr', incidents: 7, vulnerabilities: 6 },
  { month: 'May', incidents: 4, vulnerabilities: 11 },
  { month: 'Jun', incidents: 6, vulnerabilities: 9 },
  { month: 'Jul', incidents: 4, vulnerabilities: 5 },
];

export const mockNetworkDevices = [
  { id: 'NET-001', name: 'Core Switch - SW-CORE-01', type: 'Switch', ip: '10.0.0.1', location: 'Server Room A', status: 'Online', uptime: '47d 12h', vendor: 'Cisco', model: 'Catalyst 9300' },
  { id: 'NET-002', name: 'Distribution Switch - SW-DIST-01', type: 'Switch', ip: '10.0.1.1', location: 'Floor 2 IDF', status: 'Online', uptime: '47d 12h', vendor: 'Cisco', model: 'Catalyst 9200' },
  { id: 'NET-003', name: 'Perimeter Firewall - FW-PERIM-01', type: 'Firewall', ip: '10.0.0.254', location: 'Server Room A', status: 'Online', uptime: '47d 12h', vendor: 'Fortinet', model: 'FortiGate 100F' },
  { id: 'NET-004', name: 'Core Router - RTR-CORE-01', type: 'Router', ip: '10.0.0.253', location: 'Server Room A', status: 'Online', uptime: '47d 12h', vendor: 'Cisco', model: 'ISR 4331' },
  { id: 'NET-005', name: 'Access Point - AP-FL3-01', type: 'Access Point', ip: '192.168.3.1', location: 'Floor 3', status: 'Online', uptime: '12d 4h', vendor: 'Cisco', model: 'Aironet 2800' },
  { id: 'NET-006', name: 'Access Point - AP-FL1-02', type: 'Access Point', ip: '192.168.1.11', location: 'Floor 1', status: 'Offline', uptime: '0h', vendor: 'Cisco', model: 'Aironet 2800' },
];

export const mockAnnouncements = [
  { id: '1', title: 'Scheduled Maintenance — July 6th', content: 'Network maintenance window: Sunday 2:00 AM - 6:00 AM. Brief connectivity interruptions expected.', date: '2026-07-04', author: 'Lisa Chen', priority: 'High' },
  { id: '2', title: 'New ERP System Training Sessions', content: 'Mandatory ERP training sessions for all IT staff will be held July 8-10. Calendar invites sent.', date: '2026-07-03', author: 'Sarah Williams', priority: 'Medium' },
  { id: '3', title: 'Security Policy Update', content: 'Updated Password Policy v3.0 is now effective. All accounts must meet new complexity requirements.', date: '2026-07-01', author: 'Marcus Thompson', priority: 'High' },
];
