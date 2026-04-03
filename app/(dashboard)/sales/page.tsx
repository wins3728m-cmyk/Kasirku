import { prisma } from '@/lib/prisma';

export default async function SalesPage() {
  const sales = await prisma.sale.findMany({ orderBy: { createdAt: 'desc' }, take: 20, include: { user: true } });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Sales</h1>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left dark:border-slate-700">
              <th className="p-2">Invoice</th>
              <th className="p-2">Kasir</th>
              <th className="p-2">Total</th>
              <th className="p-2">Profit</th>
              <th className="p-2">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="p-2">{sale.invoiceNumber}</td>
                <td className="p-2">{sale.user.name}</td>
                <td className="p-2">Rp {Number(sale.total).toLocaleString('id-ID')}</td>
                <td className="p-2">Rp {Number(sale.profit).toLocaleString('id-ID')}</td>
                <td className="p-2">{new Date(sale.createdAt).toLocaleString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
