import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const where = from && to ? { createdAt: { gte: new Date(from), lte: new Date(to) } } : {};
  const data = await prisma.sale.findMany({ where, include: { items: true, user: true }, orderBy: { createdAt: 'desc' } });

  const totals = data.reduce(
    (acc, sale) => {
      acc.total += Number(sale.total);
      acc.profit += Number(sale.profit);
      return acc;
    },
    { total: 0, profit: 0 }
  );

  return NextResponse.json({ totals, data });
}
