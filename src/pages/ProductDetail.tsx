import Header from "@/components/layout/Header";
import ProductDetail from "@/components/products/ProductDetail";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/lib/data";
import { useParams } from "react-router-dom";

/**
 * ProductDetail page
 */
export function ProductDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />
      <ProductDetail />

      {/* Related products */}
      <section className="section-premium bg-forest-100 dark:bg-charcoal-200 transition-colors duration-700">
        <div className="container-premium mx-auto">
          <h2 className="text-3xl font-heading font-semibold text-forest-900 dark:text-ivory mb-8 text-center">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products
              .filter((p) => p.id !== id)
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetailPage;
