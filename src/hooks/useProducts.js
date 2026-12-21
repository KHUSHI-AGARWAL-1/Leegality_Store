import { useState, useEffect, useCallback } from "react";
import { getProducts, getCategories } from "../services/api";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const initializeData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [productsData, categoriesData] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeData();
  }, [initializeData]);
  const brands = [
    ...new Set(products.map((product) => product.brand).filter(Boolean)),
  ].sort();
  return { products, categories, loading, error, brands };
};

export default useProducts;
