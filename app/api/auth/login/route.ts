import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { setAuthCookie, signToken } from '@/lib/auth';
import { writeAuditLog } from '@/lib/audit';

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.isActive) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const token = await signToken({ id: user.id, email: user.email, role: user.role });
  await setAuthCookie(token);
  await writeAuditLog({ userId: user.id, action: 'LOGIN', entity: 'USER', entityId: user.id });

  return NextResponse.json({ message: 'Login success' });
}
