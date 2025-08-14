import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { firstName, lastName } = await req.json();

  // Save to database
  const name = await prisma.name.create({
    data: { firstName, lastName },
  });

  return NextResponse.json({ success: true, name });
}

export async function GET() {
  const names = await prisma.name.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(names);
} 