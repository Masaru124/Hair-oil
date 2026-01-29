import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

/**
 * Home page component
 * Features:
 * - Hero section with animations
 * - Featured products
 * - Features section
 * - Testimonials carousel
 * - Newsletter signup
 */
export function Home() {
  const featuredProducts = products
    .filter((p) => p.isBestSeller || p.isNew)
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero />

        {/* Featured Products */}
        <section className="section-premium bg-sand dark:bg-charcoal-200 transition-colors duration-700">
          <div className="container-premium mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-12"
            >
              <div>
                <h2 className="text-4xl font-heading font-semibold text-forest-900 dark:text-ivory mb-2">
                  Best Sellers
                </h2>
                <p className="text-forest-600 dark:text-sage-200">
                  Our most loved hair care essentials
                </p>
              </div>
              <Link to="/products">
                <Button variant="ghost" rightIcon={<ArrowRight size={18} />}>
                  View All
                </Button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <Features />
        <Testimonials />
        <Newsletter />
      </main>
    </div>
  );
}

export default Home;
