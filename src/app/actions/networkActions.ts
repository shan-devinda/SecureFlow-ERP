'use server';
import { prisma } from '@/lib/prisma';
export async function getNetworkDevices() {
  return prisma.networkDevice.findMany({ orderBy: { name: 'asc' } });
}
