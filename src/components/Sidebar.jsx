import { Search } from "lucide-react";

const Sidebar = ({
  categories,
  brands,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedBrands,
  setSelectedBrands,
  onClearFilters,
}) => {
 
  return (
    <div className="sidebar">
      <div className="search-bar sidebar-search">
        <Search size={21} />
        <input type="text" placeholder="Search products..." />
      </div>
      <button className="clear-filters" onClick={onClearFilters}>
        Clear Filters
      </button>
      <div className="filter-section">
        <h4>Categories</h4>
        <div className="filter-options">
        {categories.map((category) => (
          <label className="brand-option" key={category.slug}>
            <input
              type="checkbox"
              checked={selectedCategory.includes(category.slug)}
              onChange={() => setSelectedCategory(category.slug)}
            />
            {category.name}
          </label>
        ))}
        </div>
      </div>
      <div className="filter-section">
        <h4>Price Range</h4>
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
      <div className="filter-section">
        <h4>Brands</h4>
        <div className="filter-options">
        {brands.map((brand) => (
          <label className="brand-option" key={brand}>
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => setSelectedBrands(brand)}
            />
            {brand}
          </label>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Sidebar;
