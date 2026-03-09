import React, { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/store/productsSlice";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ShopPage() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const productsStatus = useSelector((state) => state.products.status);
  const productsError = useSelector((state) => state.products.error);
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState("Newest");
  const [currentPage, setCurrentPage] = useState(1);

  const PRODUCTS_PER_PAGE = 6;

  // Filter by category and price
  const filteredProducts = (products || []).filter((product) => {
    const inCategory = category === "All" || product.category === category;
    const inPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return inCategory && inPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "Price: Low to High") return a.price - b.price;
    if (sortBy === "Price: High to Low") return b.price - a.price;
    const aId = a.id || a._id || 0;
    const bId = b.id || b._id || 0;
    return aId - bId; // Default: Newest
  });

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);
  const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

  const handlePageChange = (page) => setCurrentPage(page);

  useEffect(() => {
    if (productsStatus === 'idle') dispatch(fetchProducts());
  }, [productsStatus, dispatch]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow p-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Shop</h1>
        <p className="text-gray-500 mt-2">Find your next favorite item</p>
      </header>

      <div className="container mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="md:w-1/4 bg-white p-5 rounded-xl shadow sticky top-24 h-fit">
          <h2 className="font-semibold text-lg mb-4">Filters</h2>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Category</h3>
            <ul className="space-y-2">
              {["All", "Clothing", "Shoes", "Accessories"].map((cat) => (
                <li
                  key={cat}
                  className={`cursor-pointer px-3 py-1.5 rounded-lg transition ${
                    category === cat
                      ? "bg-cyan-950 text-white"
                      : "hover:bg-gray-200"
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* Price Filter */}
          <div>
            <h3 className="font-medium mb-2">Price Range</h3>
            <input
              type="range"
              min="0"
              max="500"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
              className="w-full accent-cyan-950"
            />
            <p className="text-gray-600 text-sm mt-1">
              ${priceRange[0]} - ${priceRange[1]}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:w-3/4 flex flex-col gap-6">
          {/* Sort Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 font-medium">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </p>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-900"
            >
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsStatus === 'loading' ? (
              <p className="col-span-full text-center text-gray-500">Loading products...</p>
            ) : productsStatus === 'failed' ? (
              <p className="col-span-full text-center text-red-500">{productsError || 'Failed to load products'}</p>
            ) : paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <ProductCard
                  key={product._id || product.id}
                  id={product._id || product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products found for selected filters.
              </p>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </Button>

              {Array.from({ length: totalPages }, (_, i) => (
                <Button
                  key={i}
                  variant={currentPage === i + 1 ? "default" : "outline"}
                  onClick={() => handlePageChange(i + 1)}
                  className={`${
                    currentPage === i + 1
                      ? "bg-cyan-950 text-white"
                      : "text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </Button>
              ))}

              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="flex items-center gap-1"
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
