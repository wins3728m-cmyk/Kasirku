import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = await request.json();

  const purchase = await prisma.$transaction(async (tx) => {
    const created = await tx.purchase.create({
      data: {
        supplierId: body.supplierId,
        userId: session.id,
        totalCost: body.totalCost,
        items: {
          create: body.items
        }
      },
      include: { items: true }
    });

    for (const item of body.items) {
      await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
      await tx.stockHistory.create({
        data: {
          productId: item.productId,
          action: 'IN',
          quantity: item.quantity,
          createdBy: session.id,
          note: `Purchase ${created.id}`
        }
      });
    }

    return created;
  });

  return NextResponse.json(purchase, { status: 201 });
}
