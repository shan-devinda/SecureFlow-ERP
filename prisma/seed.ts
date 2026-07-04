import { PrismaClient } from '@prisma/client';
import { 
  mockUsers, mockAssets, mockTickets, mockLicenses, 
  mockSecurityIncidents, mockVulnerabilities, mockProjects, 
  mockDocuments, mockProcurement, mockNotifications, mockNetworkDevices 
} from '../src/lib/mockData';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Users
  for (const user of mockUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.roleId,
        roleLabel: user.role,
        department: user.department,
        avatar: user.avatar,
        mfaEnabled: user.mfaEnabled,
        status: user.status,
        phone: user.phone,
        lastLogin: user.lastLogin,
      },
    });
  }

  // 2. Assets
  for (const asset of mockAssets) {
    await prisma.asset.upsert({
      where: { assetTag: asset.id },
      update: {},
      create: {
        assetTag: asset.id,
        name: asset.name,
        category: asset.category,
        assignedTo: asset.assignedTo,
        department: asset.department,
        status: asset.status,
        warranty: asset.warranty,
        ip: asset.ip,
        serial: asset.serial,
        vendor: asset.vendor,
        purchaseDate: asset.purchaseDate,
        value: asset.value,
        notes: asset.notes,
      },
    });
  }

  // 3. Tickets & Comments
  for (const ticket of mockTickets) {
    await prisma.ticket.upsert({
      where: { ticketId: ticket.id },
      update: {},
      create: {
        ticketId: ticket.id,
        title: ticket.title,
        requester: ticket.requester,
        assignedTo: ticket.assignedTo,
        priority: ticket.priority,
        status: ticket.status,
        category: ticket.category,
        created: ticket.created,
        slaDeadline: ticket.slaDeadline,
        description: ticket.description,
        comments: {
          create: ticket.comments.map(c => ({
            id: c.id,
            author: c.author,
            content: c.content,
            timestamp: c.timestamp
          }))
        }
      },
    });
  }

  // 4. Licenses
  for (const lic of mockLicenses) {
    await prisma.license.upsert({
      where: { licenseId: lic.id },
      update: {},
      create: {
        licenseId: lic.id,
        software: lic.software,
        vendor: lic.vendor,
        type: lic.type,
        totalSeats: lic.totalSeats,
        usedSeats: lic.usedSeats,
        expiryDate: lic.expiryDate,
        cost: lic.cost,
        status: lic.status,
      },
    });
  }

  // 5. Security Incidents
  for (const inc of mockSecurityIncidents) {
    await prisma.securityIncident.upsert({
      where: { incidentId: inc.id },
      update: {},
      create: {
        incidentId: inc.id,
        title: inc.title,
        severity: inc.severity,
        status: inc.status,
        reportedBy: inc.reportedBy,
        date: inc.date,
        affected: inc.affected,
        description: inc.description,
      },
    });
  }

  // 6. Vulnerabilities
  for (const vuln of mockVulnerabilities) {
    await prisma.vulnerability.upsert({
      where: { vulnId: vuln.id },
      update: {},
      create: {
        vulnId: vuln.id,
        title: vuln.title,
        system: vuln.system,
        cvss: vuln.cvss,
        severity: vuln.severity,
        status: vuln.status,
        discovered: vuln.discovered,
        owner: vuln.owner,
      },
    });
  }

  // 7. Projects
  for (const prj of mockProjects) {
    await prisma.project.upsert({
      where: { projectId: prj.id },
      update: {},
      create: {
        projectId: prj.id,
        name: prj.name,
        manager: prj.manager,
        status: prj.status,
        priority: prj.priority,
        progress: prj.progress,
        startDate: prj.startDate,
        endDate: prj.endDate,
        team: JSON.stringify(prj.team),
        milestones: JSON.stringify(prj.milestones),
        description: prj.description,
      },
    });
  }

  // 8. Documents
  for (const doc of mockDocuments) {
    await prisma.document.upsert({
      where: { docId: doc.id },
      update: {},
      create: {
        docId: doc.id,
        title: doc.title,
        category: doc.category,
        uploadedBy: doc.uploadedBy,
        date: doc.date,
        size: doc.size,
        status: doc.status,
        version: doc.version,
        description: doc.description,
      },
    });
  }

  // 9. Procurement
  for (const po of mockProcurement) {
    await prisma.purchaseOrder.upsert({
      where: { poId: po.id },
      update: {},
      create: {
        poId: po.id,
        item: po.item,
        requestedBy: po.requestedBy,
        vendor: po.vendor,
        amount: po.amount,
        status: po.status,
        date: po.date,
        deliveryDate: po.deliveryDate,
        approvedBy: po.approvedBy,
      },
    });
  }

  // 10. Notifications
  for (const notif of mockNotifications) {
    await prisma.notification.create({
      data: {
        title: notif.title,
        message: notif.message,
        type: notif.type,
        time: notif.time,
        read: notif.read,
      },
    });
  }

  // 11. Network Devices
  for (const net of mockNetworkDevices) {
    await prisma.networkDevice.upsert({
      where: { deviceId: net.id },
      update: {},
      create: {
        deviceId: net.id,
        name: net.name,
        type: net.type,
        ip: net.ip,
        location: net.location,
        status: net.status,
        uptime: net.uptime,
        vendor: net.vendor,
        model: net.model,
      },
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
