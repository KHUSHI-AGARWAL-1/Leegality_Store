import Header from "../components/Header";
import ProductGrid from "../components/ProductGrid";
import Sidebar from "../components/Sidebar";
import useProducts from "../hooks/useProducts";
import Pagination from "../components/Pagination";
import { useState, useEffect } from "react";

const ProductList = () => {
  const { products, categories, brands, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState(() =>
    JSON.parse(sessionStorage.getItem("categories") || "[]"),
  );
  const [minPrice, setMinPrice] = useState(
    () => sessionStorage.getItem("minPrice") || "",
  );
  const [maxPrice, setMaxPrice] = useState(
    () => sessionStorage.getItem("maxPrice") || "",
  );
  const [selectedBrands, setSelectedBrands] = useState(() =>
    JSON.parse(sessionStorage.getItem("brands") || "[]"),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const handleClearFilters = () => {
    setSelectedCategory([]);
    setMinPrice("");
    setMaxPrice("");
    setSelectedBrands([]);
    setCurrentPage(1);
  };
  const handleCategoryChange = (category) => {
    if (selectedCategory.includes(category)) {
      setSelectedCategory(selectedCategory.filter((item) => item !== category));
    } else {
      setSelectedCategory([...selectedCategory, category]);
    }
    setCurrentPage(1);
  };
  const handleMinPriceChange = (price) => {
    setMinPrice(price);
    setCurrentPage(1);
  };
  const handleMaxPriceChange = (price) => {
    setMaxPrice(price);
    setCurrentPage(1);
  };
  const handleBrandsChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory.length === 0 ||
      selectedCategory.includes(product.category);

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    const matchesBrand =
      selectedBrands.length === 0 || selectedBrands.includes(product.brand);

    return (
      matchesCategory && matchesMinPrice && matchesMaxPrice && matchesBrand
    );
  });

  const productperPage = 8;
  const totalPages = Math.ceil(filteredProducts.length / productperPage);
  const startIndex = (currentPage - 1) * productperPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productperPage,
  );
  useEffect(() => {
    sessionStorage.setItem("categories", JSON.stringify(selectedCategory));
    sessionStorage.setItem("minPrice", minPrice);
    sessionStorage.setItem("maxPrice", maxPrice);
    sessionStorage.setItem("brands", JSON.stringify(selectedBrands));
  }, [selectedCategory, minPrice, maxPrice, selectedBrands]);

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>Error: {error}</h2>;
  return (
    <>
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div
        className={`listing-container ${!isSidebarOpen ? "full-width" : ""}`}
      >
        {isSidebarOpen && (
          <Sidebar
            categories={categories}
            brands={brands}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategoryChange}
            minPrice={minPrice}
            setMinPrice={handleMinPriceChange}
            maxPrice={maxPrice}
            setMaxPrice={handleMaxPriceChange}
            selectedBrands={selectedBrands}
            setSelectedBrands={handleBrandsChange}
            onClearFilters={handleClearFilters}
          />
        )}

        <div className="products-section">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <>
              <ProductGrid products={currentProducts} />
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};
export default ProductList;
