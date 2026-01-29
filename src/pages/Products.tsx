import { motion } from "framer-motion";
import { useState } from "react";
import { Search } from "lucide-react";
import Header from "@/components/layout/Header";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Badge";

/**
 * Products page with filtering and sorting
 * Features:
 * - Category filters
 * - Search functionality
 * - Grid/List view toggle
 * - Responsive layout
 */
export function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const categories = ["All", "Repair", "Growth", "Hydration", "Scalp"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      !selectedCategory ||
      selectedCategory === "All" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    }
  });

  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />

      <main className="pt-28">
        {/* Page header */}
        <section className="bg-forest-900 dark:bg-gradient-night-ritual py-16 transition-colors duration-700">
          <div className="container-premium mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              Our Collection
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 text-lg max-w-2xl mx-auto"
            >
              Discover our range of premium organic hair oils, crafted to
              transform your hair care ritual.
            </motion.p>
          </div>
        </section>

        {/* Filters and products */}
        <section className="py-12">
          <div className="container-premium mx-auto">
            {/* Search and filters */}
            <div className="flex flex-col lg:flex-row gap-6 mb-12">
              {/* Search */}
              <div className="relative flex-1">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400 dark:text-sage-300"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white dark:bg-charcoal-300 border border-forest-200 dark:border-charcoal-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500 text-forest-900 dark:text-ivory"
                />
              </div>

              {/* Category filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Tag
                    key={category}
                    onClick={() =>
                      setSelectedCategory(category === "All" ? null : category)
                    }
                    className={cn(
                      selectedCategory === category ||
                        (category === "All" && !selectedCategory)
                        ? "bg-forest-800 dark:bg-charcoal-400 text-sand dark:text-ivory"
                        : "",
                    )}
                  >
                    {category}
                  </Tag>
                ))}
              </div>

              {/* Sort dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white dark:bg-charcoal-300 border border-forest-200 dark:border-charcoal-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500 text-forest-900 dark:text-ivory"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* Results count */}
            <p className="text-forest-600 dark:text-sage-200 mb-8">
              Showing {sortedProducts.length} products
            </p>

            {/* Products grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Empty state */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-forest-600 dark:text-sage-200 text-lg mb-4">
                  No products found
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory(null);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Products;
