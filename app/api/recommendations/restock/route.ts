import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const products = await prisma.product.findMany();

  const recommendations = products
    .filter((p) => p.stock <= p.minStock)
    .map((p) => ({
      productId: p.id,
      productName: p.name,
      currentStock: p.stock,
      minimumStock: p.minStock,
      recommendedQty: Math.max(p.minStock * 2 - p.stock, 1)
    }));

  return NextResponse.json({ recommendations });
}
