import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionUser } from '@/lib/auth';
import { writeAuditLog } from '@/lib/audit';

export async function GET() {
  const products = await prisma.product.findMany({ include: { category: true } });
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const product = await prisma.product.create({
    data: {
      sku: body.sku,
      barcode: body.barcode,
      name: body.name,
      buyPrice: body.buyPrice,
      sellPrice: body.sellPrice,
      stock: body.stock,
      minStock: body.minStock,
      categoryId: body.categoryId,
      imageUrl: body.imageUrl,
      marginPercent: ((Number(body.sellPrice) - Number(body.buyPrice)) / Number(body.buyPrice)) * 100
    }
  });

  await writeAuditLog({
    userId: session.id,
    action: 'CREATE',
    entity: 'PRODUCT',
    entityId: product.id,
    payload: body
  });

  return NextResponse.json(product, { status: 201 });
}
