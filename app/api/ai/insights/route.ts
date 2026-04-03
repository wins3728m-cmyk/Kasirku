import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const topItems = await prisma.saleItem.groupBy({
    by: ['productId'],
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: 'desc' } },
    take: 5
  });

  const products = await prisma.product.findMany();

  const predictions = topItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const avgDaily = Math.max(1, Math.round((item._sum.quantity ?? 1) / 7));
    const daysLeft = product ? Math.floor(product.stock / avgDaily) : 0;

    return {
      productId: item.productId,
      productName: product?.name ?? 'Unknown',
      estimatedOutOfStockInDays: daysLeft,
      recommendation: daysLeft <= 7 ? 'Segera restock' : 'Stok masih aman'
    };
  });

  return NextResponse.json({
    message: 'AI insight generated with heuristic model. Integrasikan model ML untuk produksi.',
    predictions
  });
}
