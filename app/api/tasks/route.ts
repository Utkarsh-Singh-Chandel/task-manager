// app/api/tasks/route.ts
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const data = await req.json();
  const task = await prisma.task.create({
    data,
  });
  return NextResponse.json(task);
}
