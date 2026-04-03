import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();

  return NextResponse.json({
    provider: 'sandbox',
    status: 'pending',
    externalReference: `PAY-${Date.now()}`,
    amount: body.amount,
    note: 'Integrasi Midtrans/Xendit/Stripe dapat ditambahkan di route ini.'
  });
}
