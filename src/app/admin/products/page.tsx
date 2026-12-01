
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import ProductManager from "./ProductManager";

export default async function AdminProductsPage() {
  const authorized = await isAdmin();

  if (!authorized) {
    redirect("/");
  }

  const databaseProducts = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  const products = databaseProducts.map((product) => ({
    ...product,
    occasions: JSON.parse(product.occasions) as string[],
  }));

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;
  const bestSellers = products.filter(
    (product) => product.isBestSeller
  ).length;
  const lowStockProducts = products.filter(
    (product) => product.stock <= 5
  ).length;

  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-amber-500">
            Administration
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Product Management
          </h1>

          <p className="mt-3 text-neutral-400">
            Manage your perfume catalog, pricing, inventory, and product status.
          </p>
        </div>

        {/* Dashboard statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Products"
            value={totalProducts}
          />

          <StatCard
            title="Active Products"
            value={activeProducts}
          />

          <StatCard
            title="Best Sellers"
            value={bestSellers}
          />

          <StatCard
            title="Low Stock"
            value={lowStockProducts}
            warning={lowStockProducts > 0}
          />
        </div>

        {/* Product Manager */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:p-6">
          <ProductManager initialProducts={products} />
        </div>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  warning = false,
}: {
  title: string;
  value: number;
  warning?: boolean;
}) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 sm:p-6">
      <p className="text-sm text-neutral-400">{title}</p>

      <p
        className={`mt-2 text-3xl font-semibold ${
          warning ? "text-amber-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
