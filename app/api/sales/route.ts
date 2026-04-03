import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';
import { SaleItemInput } from '@/types/api';

function calculateItemProfit(sellPrice: number, buyPrice: number, qty: number, discount: number) {
  return (sellPrice - buyPrice) * qty - discount;
}

export async function GET() {
  const sales = await prisma.sale.findMany({ include: { items: true, user: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(sales);
}

export async function POST(request: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const items = body.items as SaleItemInput[];

  const productIds = items.map((item) => item.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } });

  const mapped = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) throw new Error(`Product not found: ${item.productId}`);

    const buyPrice = Number(product.buyPrice);
    const sellPrice = Number(product.sellPrice);
    const discount = item.discount ?? 0;
    const lineTotal = sellPrice * item.quantity - discount;

    return {
      productId: item.productId,
      quantity: item.quantity,
      buyPrice,
      sellPrice,
      discount,
      lineTotal,
      lineProfit: calculateItemProfit(sellPrice, buyPrice, item.quantity, discount)
    };
  });

  const subtotal = mapped.reduce((sum, x) => sum + x.sellPrice * x.quantity, 0);
  const discount = mapped.reduce((sum, x) => sum + x.discount, 0);
  const total = mapped.reduce((sum, x) => sum + x.lineTotal, 0);
  const profit = mapped.reduce((sum, x) => sum + x.lineProfit, 0);

  const sale = await prisma.$transaction(async (tx) => {
    const created = await tx.sale.create({
      data: {
        invoiceNumber: `INV-${Date.now()}`,
        userId: session.id,
        subtotal,
        discount,
        total,
        profit,
        paymentMethod: body.paymentMethod,
        paidAt: new Date(),
        items: {
          create: mapped
        }
      },
      include: { items: true }
    });

    for (const item of mapped) {
      await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
      await tx.stockHistory.create({
        data: {
          productId: item.productId,
          action: 'OUT',
          quantity: item.quantity,
          createdBy: session.id,
          note: `Sale ${created.invoiceNumber}`
        }
      });
    }

    return created;
  });

  return NextResponse.json(sale, { status: 201 });
}
