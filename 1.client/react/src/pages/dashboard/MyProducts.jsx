import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Plus, Trash2 } from "lucide-react";
import { getFarmerProducts, saveFarmerProducts, subscribeToFarmerData } from "../../utils/farmerStore";
import { deleteListing, getMyProducts, updateListing } from "../../features/marketplace/services/marketplaceService";

function MyProducts() {
  const [products, setProducts] = useState(getFarmerProducts);

  useEffect(() => {
    getMyProducts()
      .then((data) => setProducts(data.map((product) => ({
        ...product,
        id: product.id,
        price: Number(product.price),
        date: product.created_at,
        status: product.status === "approved" ? "active" : product.status,
      }))))
      .catch(() => setProducts(getFarmerProducts()));
    return subscribeToFarmerData(() => setProducts(getFarmerProducts()));
  }, []);

  const updateProduct = async (id, changes) => {
    const updated = products.map((product) => product.id === id ? { ...product, ...changes } : product);
    setProducts(updated);
    saveFarmerProducts(updated);
    try {
      await updateListing(id, { status: changes.status === "active" ? "approved" : "inactive" });
    } catch {
      // Existing local listings remain manageable until they are migrated to the backend.
    }
  };

  const removeProduct = async (id) => {
    const updated = products.filter((product) => product.id !== id);
    setProducts(updated);
    saveFarmerProducts(updated);
    try {
      await deleteListing(id);
    } catch {
      // Existing local listings remain removable from the local cache.
    }
  };

  return (
    <main className="min-h-full bg-slate-50">
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-emerald-800 px-5 py-8 text-white shadow-sm sm:flex-row sm:items-center sm:px-8">
        <div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">Farmer workspace</p><h1 className="mt-2 text-3xl font-bold">My products</h1><p className="mt-2 text-emerald-50">Manage every product you have uploaded.</p></div>
        <Link to="/add-product" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-800"><Plus size={18} /> Add product</Link>
      </div>

      {products.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><Package className="mx-auto text-slate-400" size={40} /><h2 className="mt-4 text-xl font-bold text-slate-900">No products uploaded yet</h2><p className="mt-2 text-slate-600">Add your first harvest to make it visible in the marketplace.</p></div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full min-w-[760px]"><thead className="border-b border-slate-200 bg-slate-50"><tr>{["Product", "Date", "Price / kg", "Quantity", "Status", "Action"].map((heading) => <th key={heading} className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">{heading}</th>)}</tr></thead><tbody>{products.map((product) => <tr key={product.id} className="border-b border-slate-100 last:border-0"><td className="px-5 py-4 font-semibold text-slate-900">{product.name}<div className="text-xs font-normal capitalize text-slate-500">{product.category}</div></td><td className="px-5 py-4 text-sm text-slate-600">{new Date(product.date).toLocaleDateString()}</td><td className="px-5 py-4 text-sm font-semibold text-slate-800">RWF {product.price.toLocaleString()}</td><td className="px-5 py-4 text-sm text-slate-700">{product.quantity} kg</td><td className="px-5 py-4"><button type="button" onClick={() => updateProduct(product.id, { status: product.status === "active" ? "inactive" : "active" })} className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${product.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{product.status}</button></td><td className="px-5 py-4"><button type="button" onClick={() => removeProduct(product.id)} className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-800"><Trash2 size={16} /> Remove</button></td></tr>)}</tbody></table></div>
      )}
    </main>
  );
}

export default MyProducts;
