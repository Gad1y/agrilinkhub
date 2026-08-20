import { useEffect, useState } from "react";
import { addFarmerNotification, getFarmerProducts, getFarmerProfile, getPublicMarketplaceProducts, saveFarmerProducts, subscribeToFarmerData } from "../../utils/farmerStore";
import { createBooking, getMarketplaceProducts } from "../../features/marketplace/services/marketplaceService";

function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [farmerProducts, setFarmerProducts] = useState(getFarmerProducts);
  const [publicProducts, setPublicProducts] = useState(getPublicMarketplaceProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [bookingQuantity, setBookingQuantity] = useState(1);
  const [bookingMessage, setBookingMessage] = useState("");
  const [backendProducts, setBackendProducts] = useState([]);

  useEffect(() => subscribeToFarmerData(() => {
    setFarmerProducts(getFarmerProducts());
    setPublicProducts(getPublicMarketplaceProducts());
  }), []);

  useEffect(() => {
    getMarketplaceProducts()
      .then((data) => setBackendProducts(Array.isArray(data) ? data : data.products || []))
      .catch(() => setBackendProducts([]));
  }, []);

  const apiProducts = backendProducts.map((product) => ({
    ...product,
    price: `RWF ${Number(product.price).toLocaleString()}/${product.unit || "kg"}`,
    quantity: `${product.quantity} ${product.unit || "kg"}`,
    seller: product.farmer_name,
    location: product.location || "Rwanda",
    rating: "New",
    image: product.image_url || "https://images.unsplash.com/photo-1488459716781-591fed8c325c?w=500&h=400&fit=crop",
    isBackendProduct: true,
  }));

  const uploadedProducts = farmerProducts
    .filter((product) => product.status === "active" && Number(product.quantity) > 0)
    .map((product) => ({
      ...product,
      price: `RWF ${product.price.toLocaleString()}/kg`,
      quantity: `${product.quantity} kg`,
      seller: getFarmerProfile()?.name || "Local farmer",
      location: [getFarmerProfile()?.district, getFarmerProfile()?.village].filter(Boolean).join(", ") || "Rwanda",
      rating: "New",
      image: product.image || "https://images.unsplash.com/photo-1488459716781-591fed8c325c?w=500&h=400&fit=crop",
      isFarmerProduct: true,
    }));

  const categories = [
    { id: "all", label: "All Products" },
    { id: "vegetables", label: "Vegetables" },
    { id: "grains", label: "Grains" },
    { id: "fruits", label: "Fruits" },
  ];

  const publicMarketProducts = publicProducts
    .filter((product) => product.status === "active" && Number(product.quantity) > 0)
    .map((product) => ({
      ...product,
      price: `RWF ${Number(product.price || 0).toLocaleString()}/kg`,
      quantity: `${product.quantity} kg`,
      seller: product.farmer_name || product.seller || getFarmerProfile()?.name || "Local farmer",
      location: product.location || "Rwanda",
      rating: "New",
      image: product.image || "https://images.unsplash.com/photo-1488459716781-591fed8c325c?w=500&h=400&fit=crop",
      isPublicProduct: true,
    }));

  const allAvailableProducts = [...publicMarketProducts, ...uploadedProducts, ...apiProducts];

  const filteredProducts =
    selectedCategory === "all"
      ? allAvailableProducts
      : allAvailableProducts.filter((p) => p.category === selectedCategory);

  const openContact = (product) => {
    setSelectedProduct(product);
    setBookingQuantity(1);
    setBookingMessage("");
  };

  const handleBooking = async (event) => {
    event.preventDefault();
    const availableQuantity = Number(String(selectedProduct.quantity).replace(/[^0-9.]/g, ""));
    const requestedQuantity = Number(bookingQuantity);
    if (!requestedQuantity || requestedQuantity < 1 || requestedQuantity > availableQuantity) {
      setBookingMessage(`Enter a quantity from 1 to ${availableQuantity} kg.`);
      return;
    }

    try {
      if (selectedProduct.isBackendProduct) {
        await createBooking(selectedProduct.id, requestedQuantity);
      } else {
        addFarmerNotification({
          type: "booking",
          message: `${requestedQuantity} kg of ${selectedProduct.name} has been booked by a buyer.`,
        });
      }
    } catch (error) {
      setBookingMessage(error.message);
      return;
    }
    if (farmerProducts.some((product) => product.id === selectedProduct.id)) {
      const updatedProducts = farmerProducts.map((product) => product.id === selectedProduct.id
        ? { ...product, quantity: product.quantity - requestedQuantity }
        : product);
      saveFarmerProducts(updatedProducts);
      setFarmerProducts(updatedProducts);
    }
    setBookingMessage("Booking submitted. The farmer has been notified.");
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 border border-green-200">
            <span className="text-xs font-semibold uppercase tracking-wide text-green-700">Agricultural Marketplace</span>
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
              Fresh Products. Direct from Farmers.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl">
              Discover fresh agricultural products from local farmers with transparent pricing and quality you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600 mb-6">Filter by Category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "bg-green-700 text-white shadow-md hover:shadow-lg"
                  : "bg-white border-2 border-slate-200 text-slate-700 hover:border-green-700 hover:text-green-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Results Count */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <p className="text-sm text-slate-600 font-medium">
          Showing <span className="text-green-700 font-semibold">{filteredProducts.length}</span> products
        </p>
      </section>

      {/* Products Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={product.image || "https://images.unsplash.com/photo-1488459716781-591fed8c325c?auto=format&fit=crop&w=900&q=80"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://images.unsplash.com/photo-1488459716781-591fed8c325c?auto=format&fit=crop&w=900&q=80";
                  }}
                />
                
                {/* Category Badge */}
                <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-700 shadow-sm">
                  In Stock
                </div>

                {/* Price Badge */}
                <div className="absolute right-4 top-4 rounded-full bg-green-700 px-3 py-1.5 text-sm font-bold text-white shadow-lg">
                  {product.price}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4 p-6">
                {/* Header with Rating */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-700 mb-1">Fresh Produce</p>
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700 whitespace-nowrap flex-shrink-0">
                    <span>★</span>
                    <span>{product.rating}</span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-600">Location</span>
                    <span className="font-semibold text-slate-900">{product.location}</span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-600">Available</span>
                    <span className="font-semibold text-slate-900">{product.quantity}</span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-slate-600">Farmer</span>
                    <span className="font-semibold text-slate-900">{product.seller}</span>
                  </div>
                </div>

                {/* Contact Button */}
                <button
                  type="button"
                  onClick={() => openContact(product)}
                  className="w-full rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 active:scale-[0.98] shadow-sm hover:shadow-md"
                >
                  Contact Farmer / Book
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 text-6xl">🌱</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-600">Try selecting a different category.</p>
          </div>
        )}
      </section>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6" role="dialog" aria-modal="true" aria-labelledby="contact-farmer-title">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Farmer contact</p><h2 id="contact-farmer-title" className="mt-1 text-2xl font-bold text-slate-900">{selectedProduct.name}</h2></div>
              <button type="button" onClick={() => setSelectedProduct(null)} className="text-2xl leading-none text-slate-400 hover:text-slate-700" aria-label="Close contact dialog">×</button>
            </div>
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700"><div className="flex justify-between gap-4"><span>Farmer</span><strong>{selectedProduct.seller}</strong></div><div className="mt-2 flex justify-between gap-4"><span>Phone</span><strong>{getFarmerProfile()?.phone || "Phone not added yet"}</strong></div><div className="mt-2 flex justify-between gap-4"><span>Available</span><strong>{selectedProduct.quantity}</strong></div></div>
            <form onSubmit={handleBooking} className="mt-5 space-y-4"><label className="block text-sm font-semibold text-slate-700">Booking quantity (kg)<input type="number" min="1" max={Number(String(selectedProduct.quantity).replace(/[^0-9.]/g, ""))} value={bookingQuantity} onChange={(event) => setBookingQuantity(event.target.value)} className="input-field mt-2" /></label><button type="submit" className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800">Book available product</button></form>
            {bookingMessage && <p className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${bookingMessage.startsWith("Booking") ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{bookingMessage}</p>}
          </div>
        </div>
      )}
    </main>
  );
}

export default Marketplace;