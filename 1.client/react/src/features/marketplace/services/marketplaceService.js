/**
 * Marketplace Service
 * Handles marketplace API calls for products and listings
 */

import { apiRequest } from "../../../services/api";

/**
 * Fetch all marketplace products
 * @param {Object} filters - Filter options (category, price range, etc.)
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Promise<Object>} Products list and metadata
 */
export async function getMarketplaceProducts(filters = {}, page = 1, limit = 10) {
  const params = new URLSearchParams({ page, limit, ...filters });
  return apiRequest(`/products?${params}`);
}

/**
 * Get single product details
 * @param {string} productId - Product ID
 * @returns {Promise<Object>} Product details
 */
export async function getProductDetails(productId) {
  return apiRequest(`/products/${productId}`);
}

/**
 * Create marketplace listing
 * @param {Object} listingData - Listing information
 * @returns {Promise<Object>} Created listing
 */
export async function createListing(listingData) {
  const normalized = {
    ...listingData,
    price: Number(listingData.price),
    quantity: Number(listingData.quantity),
    status: listingData.status || "approved",
    unit: listingData.unit || "kg",
  };

  const shouldUploadImage =
    listingData.image instanceof File ||
    typeof listingData.image === "string" && (listingData.image.startsWith("data:") || listingData.image.startsWith("blob:"));

  if (shouldUploadImage) {
    const formData = new FormData();
    Object.entries({
      name: normalized.name,
      category: normalized.category,
      quantity: String(normalized.quantity),
      unit: normalized.unit,
      price: String(normalized.price),
      status: normalized.status,
      image: listingData.image,
    }).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        formData.append(key, value);
      }
    });

    return apiRequest("/products", { method: "POST", body: formData });
  }

  return apiRequest("/products", {
    method: "POST",
    body: JSON.stringify({
      ...normalized,
      image_url: listingData.image || null,
    }),
  });
}

/**
 * Update marketplace listing
 * @param {string} listingId - Listing ID
 * @param {Object} updates - Updated data
 * @returns {Promise<Object>} Updated listing
 */
export async function updateListing(listingId, updates) {
  return apiRequest(`/products/${listingId}`, { method: "PUT", body: JSON.stringify(updates) });
}

/**
 * Delete marketplace listing
 * @param {string} listingId - Listing ID
 * @returns {Promise<void>}
 */
export async function deleteListing(listingId) {
  return apiRequest(`/products/${listingId}`, { method: "DELETE" });
}

export async function getMyProducts() {
  return apiRequest("/products/my-products");
}

export async function createBooking(productId, quantity, message = "") {
  return apiRequest("/inquiries", {
    method: "POST",
    body: JSON.stringify({ product_id: productId, quantity, message }),
  });
}

export async function getFarmerBookings() {
  return apiRequest("/inquiries/farmer");
}

export async function getFarmerNotifications() {
  return apiRequest("/inquiries/farmer/notifications");
}

export async function markFarmerNotificationsRead() {
  return apiRequest("/inquiries/farmer/notifications/read", { method: "PATCH" });
}
