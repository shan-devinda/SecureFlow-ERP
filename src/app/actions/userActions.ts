'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getUsers() {
  return prisma.user.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function createUser(data: {
  name: string;
  email: string;
  role: string;
  roleLabel: string;
  department: string;
  phone?: string;
}) {
  try {
    const avatar = data.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    
    const newUser = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        role: data.role,
        roleLabel: data.roleLabel,
        department: data.department,
        phone: data.phone || null,
        avatar,
        mfaEnabled: false,
        status: 'Active',
      }
    });
    
    revalidatePath('/users');
    return { success: true, user: newUser };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create user' };
  }
}

export async function updateUser(id: string, data: Partial<{
  name: string;
  email: string;
  role: string;
  roleLabel: string;
  department: string;
  status: string;
  phone: string;
  mfaEnabled: boolean;
  avatar: string;
  avatarColor: string;
}>) {
  try {
    const updateData: any = { ...data };
    if (data.name && !data.avatar) {
      updateData.avatar = data.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }
    
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
    });
    
    revalidatePath('/users');
    return { success: true, user: updatedUser };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update user' };
  }
}

export async function deleteUser(id: string) {
  try {
    await prisma.user.delete({
      where: { id },
    });
    
    revalidatePath('/users');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete user' };
  }
}
