import { prisma } from '@/lib/prisma';

export default async function InventoryPage() {
  const products = await prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <a href="/api/recommendations/restock" className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
          Lihat Rekomendasi Restock (AI)
        </a>
      </div>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left dark:border-slate-700">
              <th className="p-2">Nama</th>
              <th className="p-2">Kategori</th>
              <th className="p-2">Beli</th>
              <th className="p-2">Jual</th>
              <th className="p-2">Stok</th>
              <th className="p-2">Min Stok</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.category.name}</td>
                <td className="p-2">Rp {Number(product.buyPrice).toLocaleString('id-ID')}</td>
                <td className="p-2">Rp {Number(product.sellPrice).toLocaleString('id-ID')}</td>
                <td className="p-2">{product.stock}</td>
                <td className="p-2">{product.minStock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
