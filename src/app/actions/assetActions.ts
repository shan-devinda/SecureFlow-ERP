'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getAssets() {
  return prisma.asset.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function createAsset(data: {
  assetTag?: string;
  name: string;
  category: string;
  assignedTo?: string | null;
  department: string;
  status: string;
  warranty?: string | null;
  ip?: string | null;
  serial?: string | null;
  vendor: string;
  purchaseDate?: string | null;
  value: number;
  notes?: string | null;
}) {
  try {
    const assetTag = data.assetTag || `TAG-${Date.now()}`;
    const newAsset = await prisma.asset.create({
      data: {
        ...data,
        assetTag,
      }
    });
    
    revalidatePath('/assets');
    return { success: true, asset: newAsset };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create asset' };
  }
}

export async function updateAsset(id: string, data: Partial<{
  name: string;
  category: string;
  assignedTo: string | null;
  department: string;
  status: string;
  warranty: string | null;
  ip: string | null;
  serial: string | null;
  vendor: string;
  purchaseDate: string | null;
  value: number;
  notes: string | null;
}>) {
  try {
    const updatedAsset = await prisma.asset.update({
      where: { id },
      data,
    });
    
    revalidatePath('/assets');
    return { success: true, asset: updatedAsset };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update asset' };
  }
}

export async function deleteAsset(id: string) {
  try {
    await prisma.asset.delete({
      where: { id },
    });
    
    revalidatePath('/assets');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete asset' };
  }
}
