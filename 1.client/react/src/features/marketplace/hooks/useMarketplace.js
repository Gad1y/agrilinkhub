/**
 * useMarketplace - Custom hook for marketplace operations
 * Manages marketplace state and product fetching
 */

import { useState, useCallback, useEffect } from "react";
import { getMarketplaceProducts, getProductDetails } from "../services/marketplaceService";

export function useMarketplace() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  /**
   * Fetch products from marketplace
   */
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMarketplaceProducts(
        filters,
        pagination.page,
        pagination.limit
      );
      const products = Array.isArray(data) ? data : data.products || [];
      setProducts(products);
      setPagination((prev) => ({
        ...prev,
        total: Array.isArray(data) ? products.length : data.total || products.length,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit]);

  // Fetch products when filters or pagination change
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  /**
   * Fetch single product details
   */
  const getProduct = useCallback(async (productId) => {
    try {
      setLoading(true);
      setError(null);
      const product = await getProductDetails(productId);
      setSelectedProduct(product);
      return product;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Update filters and reset to page 1
   */
  const applyFilters = useCallback((newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
  }, []);

  /**
   * Go to specific page
   */
  const goToPage = useCallback((page) => {
    setPagination((prev) => ({
      ...prev,
      page,
    }));
  }, []);

  return {
    products,
    selectedProduct,
    loading,
    error,
    filters,
    pagination,
    fetchProducts,
    getProduct,
    applyFilters,
    goToPage,
  };
}
