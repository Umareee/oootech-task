'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// User Actions
export async function getUsers() {
  return prisma.user.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function createUser(name: string, email: string) {
  const user = await prisma.user.create({
    data: { name, email },
  });
  revalidatePath('/');
  return user;
}

// Business Actions
export async function getBusinesses() {
  return prisma.business.findMany({
    include: {
      projects: {
        include: {
          tasks: {
            include: {
              assignee: true,
            },
          },
        },
      },
    },
    orderBy: { name: 'asc' },
  });
}

export async function createBusiness(name: string, description?: string) {
  const business = await prisma.business.create({
    data: { name, description },
  });
  revalidatePath('/');
  return business;
}

// Project Actions
export async function createProject(name: string, type: string, businessId: string) {
  const project = await prisma.project.create({
    data: { name, type, businessId },
  });
  revalidatePath('/');
  return project;
}

// Task Actions
export async function createTask(
  title: string,
  projectId: string,
  assigneeId?: string,
  description?: string
) {
  const task = await prisma.task.create({
    data: {
      title,
      projectId,
      assigneeId,
      description,
    },
  });
  revalidatePath('/');
  return task;
}

export async function updateTaskStatus(taskId: string, status: string) {
  const task = await prisma.task.update({
    where: { id: taskId },
    data: { status },
  });
  revalidatePath('/');
  return task;
}

// Global Dashboard Data
export async function getDashboardData() {
  const [businesses, users, recentTasks] = await Promise.all([
    getBusinesses(),
    getUsers(),
    prisma.task.findMany({
      take: 10,
      orderBy: { updatedAt: 'desc' },
      include: {
        assignee: true,
        project: {
          include: {
            business: true,
          },
        },
      },
    }),
  ]);

  return { businesses, users, recentTasks };
}
