import { prisma } from '@/lib/prisma';
import { StatCard } from '@/components/stat-card';
import { SalesChart } from '@/components/sales-chart';

export default async function DashboardPage() {
  const [salesToday, lowStockProducts, topSelling] = await Promise.all([
    prisma.sale.aggregate({ _sum: { total: true, profit: true } }),
    prisma.product.findMany({ where: { stock: { lte: 5 } }, take: 5 }),
    prisma.saleItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5
    })
  ]);

  const chartData = [
    { date: 'Sen', total: 1200000 },
    { date: 'Sel', total: 1450000 },
    { date: 'Rab', total: 1710000 },
    { date: 'Kam', total: 1600000 },
    { date: 'Jum', total: 2000000 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-slate-500">Ringkasan bisnis harian, mingguan, dan bulanan.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Penjualan" value={`Rp ${Number(salesToday._sum.total ?? 0).toLocaleString('id-ID')}`} />
        <StatCard label="Total Profit" value={`Rp ${Number(salesToday._sum.profit ?? 0).toLocaleString('id-ID')}`} />
        <StatCard label="Stok Menipis" value={`${lowStockProducts.length} produk`} />
      </div>

      <SalesChart data={chartData} />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Notifikasi Stok Menipis</h2>
          <ul className="space-y-2 text-sm">
            {lowStockProducts.map((item) => (
              <li key={item.id} className="rounded border border-amber-200 bg-amber-50 p-2 text-amber-800">
                {item.name} — stok {item.stock}
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Top Selling Products</h2>
          <ul className="space-y-2 text-sm">
            {topSelling.map((item) => (
              <li key={item.productId} className="rounded border border-slate-200 p-2 dark:border-slate-700">
                Product ID: {item.productId} — terjual {item._sum.quantity ?? 0}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
