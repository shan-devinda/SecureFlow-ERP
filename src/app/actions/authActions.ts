'use server';

import { prisma } from '@/lib/prisma';
import { setSession, clearSession, getSession } from '@/lib/auth';

export async function loginAction(email: string, password: string) {
  if (!email || !password || password.length < 4) {
    return { success: false, error: 'Invalid email or password.' };
  }

  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }

  if (user.mfaEnabled) {
    // Return requiresMfa without setting session
    return { success: true, requiresMfa: true, userEmail: user.email };
  }

  await setSession(user);
  return { success: true, requiresMfa: false, user };
}

export async function verifyMfaAction(email: string, code: string) {
  if (code !== '123456') {
    return { success: false, error: 'Invalid MFA code.' };
  }

  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (!user) {
    return { success: false, error: 'User not found.' };
  }

  await setSession(user);
  return { success: true, user };
}

export async function logoutAction() {
  await clearSession();
  return { success: true };
}

export async function switchRoleAction(role: string) {
  const user = await prisma.user.findFirst({
    where: { role: role },
  });

  if (!user) {
    return { success: false, error: 'Role not found.' };
  }

  await setSession(user);
  return { success: true, user };
}

export async function getCurrentUserAction() {
  const session = await getSession();
  if (!session || !session.user) return null;
  
  // Verify the user still exists in the DB
  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  });
  
  return user;
}
