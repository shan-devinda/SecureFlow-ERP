'use server';
import { prisma } from '@/lib/prisma';
export async function getLicenses() {
  return prisma.license.findMany({ orderBy: { software: 'asc' } });
}
