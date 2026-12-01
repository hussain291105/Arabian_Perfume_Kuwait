
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  family: string;
  occasions: string[];
  notes: string;
  price: number;
  rating: string;
  reviews: number;
  badge: string | null;
  image: string;
  stock: number;
  isActive: boolean;
  isBestSeller: boolean;
};

type ProductForm = {
  name: string;
  slug: string;
  category: string;
  family: string;
  occasions: string;
  notes: string;
  price: string;
  rating: string;
  reviews: string;
  badge: string;
  image: string;
  stock: string;
  isActive: boolean;
  isBestSeller: boolean;
};

const emptyForm: ProductForm = {
  name: "",
  slug: "",
  category: "Perfume",
  family: "",
  occasions: "",
  notes: "",
  price: "",
  rating: "5.0",
  reviews: "0",
  badge: "",
  image: "",
  stock: "0",
  isActive: true,
  isBestSeller: false,
};

export default function ProductManager({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const router = useRouter();

  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filteredProducts = products.filter((product) => {
    const searchTerm = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.family.toLowerCase().includes(searchTerm) ||
      product.slug.toLowerCase().includes(searchTerm)
    );
  });

  function openCreateForm() {
    setEditingProduct(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function openEditForm(product: Product) {
    setEditingProduct(product);

    setForm({
      name: product.name,
      slug: product.slug,
      category: product.category,
      family: product.family,
      occasions: product.occasions.join(", "),
      notes: product.notes,
      price: String(product.price),
      rating: product.rating,
      reviews: String(product.reviews),
      badge: product.badge ?? "",
      image: product.image,
      stock: String(product.stock),
      isActive: product.isActive,
      isBestSeller: product.isBestSeller,
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingProduct(null);
    setForm(emptyForm);
    setError("");
  }

  function updateForm<K extends keyof ProductForm>(
    field: K,
    value: ProductForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function saveProduct() {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || generateSlug(form.name),
        category: form.category.trim(),
        family: form.family.trim(),
        occasions: form.occasions
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        notes: form.notes.trim(),
        price: Number(form.price),
        rating: form.rating,
        reviews: Number(form.reviews),
        badge: form.badge.trim() || null,
        image: form.image.trim(),
        stock: Number(form.stock),
        isActive: form.isActive,
        isBestSeller: form.isBestSeller,
      };

      const response = await fetch(
        editingProduct
          ? `/api/products/${editingProduct.id}`
          : "/api/products",
        {
          method: editingProduct ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save product.");
      }

      if (editingProduct) {
        setProducts((previous) =>
          previous.map((product) =>
            product.id === editingProduct.id
              ? result.product
              : product
          )
        );
      } else {
        setProducts((previous) => [
          result.product,
          ...previous,
        ]);
      }

      setSuccess(
        editingProduct
          ? "Product updated successfully."
          : "Product created successfully."
      );

      setShowForm(false);
      setEditingProduct(null);
      setForm(emptyForm);

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `/api/products/${product.id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to delete product.");
      }

      setProducts((previous) =>
        previous.filter((item) => item.id !== product.id)
      );

      setSuccess(`${product.name} deleted successfully.`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete product."
      );
    }
  }

  async function toggleProduct(
    product: Product,
    field: "isActive" | "isBestSeller"
  ) {
    const newValue = !product[field];

    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `/api/products/${product.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            [field]: newValue,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update product.");
      }

      setProducts((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? result.product
            : item
        )
      );

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update product."
      );
    }
  }

  async function updateStock(product: Product) {
    const newStock = window.prompt(
      `Enter new stock quantity for ${product.name}:`,
      String(product.stock)
    );

    if (newStock === null) return;

    const stock = Number(newStock);

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a non-negative whole number.");
      return;
    }

    try {
      const response = await fetch(
        `/api/products/${product.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ stock }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update stock.");
      }

      setProducts((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? result.product
            : item
        )
      );

      setSuccess(`Stock updated for ${product.name}.`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update stock."
      );
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="mt-1 text-sm text-neutral-400">
            {filteredProducts.length} products displayed
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="rounded-lg bg-amber-500 px-5 py-3 font-medium text-black transition hover:bg-amber-400"
        >
          + Add Product
        </button>
      </div>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search products..."
        className="mb-6 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-amber-500"
      />

      {error && !showForm && (
        <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
          {success}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left">
          <thead>
            <tr className="border-b border-neutral-800 text-sm text-neutral-400">
              <th className="pb-4 pr-4">Product</th>
              <th className="pb-4 pr-4">Category</th>
              <th className="pb-4 pr-4">Price</th>
              <th className="pb-4 pr-4">Stock</th>
              <th className="pb-4 pr-4">Status</th>
              <th className="pb-4 pr-4">Best Seller</th>
              <th className="pb-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className="border-b border-neutral-800"
              >
                <td className="py-4 pr-4">
                  <div className="font-medium">
                    {product.name}
                  </div>

                  <div className="mt-1 text-xs text-neutral-500">
                    {product.slug}
                  </div>
                </td>

                <td className="py-4 pr-4 text-neutral-400">
                  {product.category}
                </td>

                <td className="py-4 pr-4 whitespace-nowrap">
                  ₹{product.price.toLocaleString("en-IN")}
                </td>

                <td className="py-4 pr-4">
                  <button
                    onClick={() => updateStock(product)}
                    className={`rounded-md px-3 py-1 text-sm transition ${
                      product.stock === 0
                        ? "bg-red-500/10 text-red-400"
                        : product.stock <= 5
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-neutral-800 text-white"
                    }`}
                    title="Click to update stock"
                  >
                    {product.stock} ✏️
                  </button>
                </td>

                <td className="py-4 pr-4">
                  <button
                    onClick={() =>
                      toggleProduct(product, "isActive")
                    }
                    className={`rounded-full px-3 py-1 text-xs transition ${
                      product.isActive
                        ? "bg-green-500/10 text-green-400"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </button>
                </td>

                <td className="py-4 pr-4">
                  <button
                    onClick={() =>
                      toggleProduct(product, "isBestSeller")
                    }
                    className={`rounded-full px-3 py-1 text-xs transition ${
                      product.isBestSeller
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {product.isBestSeller ? "⭐ Yes" : "No"}
                  </button>
                </td>

                <td className="py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditForm(product)}
                      className="rounded-md border border-neutral-700 px-3 py-2 text-sm transition hover:border-amber-500 hover:text-amber-400"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(product)}
                      className="rounded-md border border-red-500/30 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="py-12 text-center text-neutral-500"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">
                {editingProduct
                  ? "Edit Product"
                  : "Add New Product"}
              </h2>

              <button
                onClick={closeForm}
                className="text-2xl text-neutral-400 transition hover:text-white"
              >
                ×
              </button>
            </div>

            {error && (
              <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField label="Product Name">
                <input
                  value={form.name}
                  onChange={(event) => {
                    const name = event.target.value;

                    setForm((previous) => ({
                      ...previous,
                      name,
                      slug:
                        !editingProduct ||
                        previous.slug ===
                          generateSlug(previous.name)
                          ? generateSlug(name)
                          : previous.slug,
                    }));
                  }}
                  className="form-input"
                  placeholder="Oud Royale"
                />
              </FormField>

              <FormField label="Slug">
                <input
                  value={form.slug}
                  onChange={(event) =>
                    updateForm("slug", event.target.value)
                  }
                  className="form-input"
                  placeholder="oud-royale"
                />
              </FormField>

              <FormField label="Category">
                <input
                  value={form.category}
                  onChange={(event) =>
                    updateForm("category", event.target.value)
                  }
                  className="form-input"
                  placeholder="Perfume"
                />
              </FormField>

              <FormField label="Fragrance Family">
                <input
                  value={form.family}
                  onChange={(event) =>
                    updateForm("family", event.target.value)
                  }
                  className="form-input"
                  placeholder="Woody"
                />
              </FormField>

              <FormField label="Price (₹)">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(event) =>
                    updateForm("price", event.target.value)
                  }
                  className="form-input"
                  placeholder="4999"
                />
              </FormField>

              <FormField label="Stock Quantity">
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(event) =>
                    updateForm("stock", event.target.value)
                  }
                  className="form-input"
                  placeholder="10"
                />
              </FormField>

              <FormField label="Rating">
                <input
                  value={form.rating}
                  onChange={(event) =>
                    updateForm("rating", event.target.value)
                  }
                  className="form-input"
                  placeholder="5.0"
                />
              </FormField>

              <FormField label="Review Count">
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.reviews}
                  onChange={(event) =>
                    updateForm("reviews", event.target.value)
                  }
                  className="form-input"
                  placeholder="0"
                />
              </FormField>

              <FormField label="Badge">
                <input
                  value={form.badge}
                  onChange={(event) =>
                    updateForm("badge", event.target.value)
                  }
                  className="form-input"
                  placeholder="BEST SELLER"
                />
              </FormField>

              <FormField label="Product Image URL">
                <input
                  value={form.image}
                  onChange={(event) =>
                    updateForm("image", event.target.value)
                  }
                  className="form-input"
                  placeholder="https://..."
                />
              </FormField>

              <FormField label="Occasions (comma-separated)">
                <input
                  value={form.occasions}
                  onChange={(event) =>
                    updateForm("occasions", event.target.value)
                  }
                  className="form-input"
                  placeholder="Evening, Special Occasion, Party"
                />
              </FormField>

              <FormField label="Fragrance Notes">
                <input
                  value={form.notes}
                  onChange={(event) =>
                    updateForm("notes", event.target.value)
                  }
                  className="form-input"
                  placeholder="Oud · Amber · Saffron"
                />
              </FormField>
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) =>
                    updateForm("isActive", event.target.checked)
                  }
                  className="accent-amber-500"
                />
                Product Active
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isBestSeller}
                  onChange={(event) =>
                    updateForm(
                      "isBestSeller",
                      event.target.checked
                    )
                  }
                  className="accent-amber-500"
                />
                Best Seller
              </label>
            </div>

            {form.image && (
              <div className="mt-6">
                <p className="mb-2 text-sm text-neutral-400">
                  Image Preview
                </p>

                <img
                  src={form.image}
                  alt="Product preview"
                  className="h-48 w-full rounded-lg border border-neutral-800 object-cover"
                />
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={closeForm}
                disabled={loading}
                className="rounded-lg border border-neutral-700 px-5 py-3 transition hover:bg-neutral-800"
              >
                Cancel
              </button>

              <button
                onClick={saveProduct}
                disabled={loading}
                className="rounded-lg bg-amber-500 px-5 py-3 font-medium text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Saving..."
                  : editingProduct
                    ? "Save Changes"
                    : "Create Product"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .form-input {
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid #404040;
          background: #171717;
          padding: 0.75rem 1rem;
          color: white;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          border-color: #f59e0b;
        }
      `}</style>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-neutral-400">
        {label}
      </label>
      {children}
    </div>
  );
}
