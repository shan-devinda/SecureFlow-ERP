'use server';
import { prisma } from '@/lib/prisma';
export async function getPurchaseOrders() {
  return prisma.purchaseOrder.findMany({ orderBy: { date: 'desc' } });
}
