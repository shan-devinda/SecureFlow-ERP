'use server';
import { prisma } from '@/lib/prisma';
export async function getSecurityIncidents() {
  return prisma.securityIncident.findMany({ orderBy: { date: 'desc' } });
}
export async function getVulnerabilities() {
  return prisma.vulnerability.findMany({ orderBy: { discovered: 'desc' } });
}
