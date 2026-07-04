'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getTickets() {
  return prisma.ticket.findMany({
    orderBy: { created: 'desc' },
    include: { comments: true }
  });
}

export async function addComment(ticketId: string, author: string, content: string) {
  try {
    const timestamp = new Date().toLocaleString();
    const comment = await prisma.comment.create({
      data: {
        ticketId,
        author,
        content,
        timestamp
      }
    });
    revalidatePath('/helpdesk');
    return { success: true, comment };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to add comment' };
  }
}

export async function createTicket(data: {
  title: string;
  requester: string;
  assignedTo?: string | null;
  priority: string;
  status: string;
  category: string;
  description: string;
}) {
  try {
    const ticketId = `TKT-${Math.floor(Math.random() * 9000) + 1000}`;
    const createdDate = new Date().toISOString().split('T')[0];
    
    // Auto-generate an SLA deadline (e.g. +3 days)
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 3);
    const slaDeadline = deadline.toISOString().split('T')[0];
    
    const newTicket = await prisma.ticket.create({
      data: {
        ticketId,
        ...data,
        created: createdDate,
        slaDeadline,
      }
    });
    
    revalidatePath('/helpdesk');
    return { success: true, ticket: newTicket };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create ticket' };
  }
}

export async function updateTicket(id: string, data: Partial<{
  title: string;
  requester: string;
  assignedTo: string | null;
  priority: string;
  status: string;
  category: string;
  description: string;
}>) {
  try {
    const updatedTicket = await prisma.ticket.update({
      where: { id },
      data,
    });
    
    revalidatePath('/helpdesk');
    return { success: true, ticket: updatedTicket };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to update ticket' };
  }
}

export async function deleteTicket(id: string) {
  try {
    await prisma.ticket.delete({
      where: { id },
    });
    
    revalidatePath('/helpdesk');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to delete ticket' };
  }
}
