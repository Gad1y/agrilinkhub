import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, PackagePlus } from "lucide-react";
import { createListing } from "../../features/marketplace/services/marketplaceService";
import { addFarmerProduct, addPublicMarketplaceProduct, getCurrentAccountEmail } from "../../utils/farmerStore";

const initialForm = { name: "", category: "vegetables", price: "", quantity: "", image: "", status: "active" };

function AddProduct() {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((current) => ({ ...current, image: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.name || !formData.price || !formData.quantity) {
      setError("Product name, price, and quantity are required.");
      return;
    }

    const productPayload = {
      name: formData.name.trim(),
      category: formData.category,
      quantity: Number(formData.quantity),
      unit: "kg",
      price: Number(formData.price),
      image: formData.image || null,
      status: formData.status,
      date: new Date().toISOString(),
    };

    const localProduct = {
      ...productPayload,
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      status: formData.status,
      image: productPayload.image || "https://images.unsplash.com/photo-1488459716781-591fed8c325c?w=500&h=400&fit=crop",
      seller: getCurrentAccountEmail() || "Farmer",
      location: "Rwanda",
      farmer_name: "Farmer",
    };

    addFarmerProduct(localProduct);
    addPublicMarketplaceProduct({
      ...localProduct,
      isPublicProduct: true,
    });

    try {
      await createListing({
        ...productPayload,
        image: formData.image || null,
        status: formData.status === "active" ? "approved" : "inactive",
      });
    } catch (requestError) {
      setError(requestError.message || "Could not publish the product. It has been saved locally for now.");
      return;
    }

    navigate("/my-products");
  };

  return (
    <main className="min-h-full bg-slate-50">
      <section className="rounded-2xl bg-slate-900 px-5 py-8 text-white shadow-sm sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Farmer workspace</p>
        <h1 className="mt-2 text-3xl font-bold">Add product</h1>
        <p className="mt-2 text-slate-300">Publish your harvest to the AgriLink marketplace.</p>
      </section>

      <form onSubmit={handleSubmit} className="mt-6 max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-700">Product name</span><input name="name" value={formData.name} onChange={handleChange} placeholder="Fresh tomatoes" className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Category</span><select name="category" value={formData.category} onChange={handleChange} className="input-field"><option value="vegetables">Vegetables</option><option value="grains">Grains</option><option value="fruits">Fruits</option><option value="other">Other</option></select></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Price per kg (RWF)</span><input type="number" min="1" name="price" value={formData.price} onChange={handleChange} placeholder="1200" className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Quantity (kg)</span><input type="number" min="1" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="120" className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Listing status</span><select name="status" value={formData.status} onChange={handleChange} className="input-field"><option value="active">Active</option><option value="inactive">Inactive</option></select></label>

          <div className="sm:col-span-2 space-y-3">
            <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-700">Product image <span className="font-normal text-slate-400">(upload or paste URL)</span></span><div className="flex items-center gap-3"><ImagePlus size={18} className="text-slate-400" /><input type="file" accept="image/*" onChange={handleImageChange} className="input-field file:mr-3 file:rounded-full file:border-0 file:bg-emerald-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-emerald-700" /></div></label>
            <input type="url" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." className="input-field" />
          </div>
        </div>
        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"><PackagePlus size={18} /> Add product</button>
      </form>
    </main>
  );
}

export default AddProduct;
