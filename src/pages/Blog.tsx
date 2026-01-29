import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import { blogPosts } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { BlogCard, BlogGrid } from "@/components/blog/BlogCard";
import {
  SparkleParticles,
  FloatingSparkle,
  GlowingOrb,
} from "@/components/shared/MagicalEffects";

/**
 * Blog page with editorial journal layout
 * Features:
 * - Featured post section
 * - Grid of latest articles
 * - Magical sparkle effects
 * - Staggered animations
 */
export function Blog() {
  return (
    <div className="min-h-screen bg-sand dark:bg-charcoal transition-colors duration-700">
      <Header />

      <main className="pt-28">
        {/* Hero Section */}
        <section className="py-20 bg-forest-900 dark:bg-gradient-night-ritual relative overflow-hidden transition-colors duration-700">
          {/* Magical Background Effects */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <SparkleParticles count={20} />
            <GlowingOrb
              size={400}
              color="bg-gold-500/10"
              className="top-0 left-0"
            />
            <GlowingOrb
              size={300}
              color="bg-forest-500/10"
              className="bottom-0 right-0"
              delay={1}
            />
            <FloatingSparkle
              size={24}
              className="top-[30%] right-[20%] hidden lg:block"
            />
            <FloatingSparkle
              size={20}
              color="text-gold-300"
              className="bottom-[30%] left-[15%] hidden lg:block"
            />
          </div>

          <div className="container-premium mx-auto text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              The Apothecary Journal
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 text-lg max-w-2xl mx-auto"
            >
              Discover ancient wisdom, modern rituals, and the science behind
              botanical hair care.
            </motion.p>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-20">
          <div className="container-premium mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-gold-500 text-sm font-medium uppercase tracking-wider">
                Featured Story
              </span>
              <h2 className="text-2xl font-heading font-semibold text-forest-900 dark:text-ivory mt-2">
                From Our Latest Issue
              </h2>
            </motion.div>

            <BlogGrid posts={blogPosts} featuredIndex={0} />
          </div>
        </section>

        {/* All Articles Grid */}
        <section className="py-20 bg-sand-100 dark:bg-charcoal-200 transition-colors duration-700">
          <div className="container-premium mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-gold-500 text-sm font-medium uppercase tracking-wider">
                  Explore
                </span>
                <h2 className="text-2xl font-heading font-semibold text-forest-900 dark:text-ivory mt-2">
                  All Articles
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="section-premium bg-forest-900 dark:bg-gradient-night-ritual relative overflow-hidden">
          {/* Magical Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <SparkleParticles count={15} />
            <GlowingOrb
              size={300}
              color="bg-gold-500/10"
              className="top-0 right-0"
            />
          </div>

          <div className="container-premium mx-auto text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-heading font-semibold text-sand dark:text-ivory mb-4"
            >
              Stay Connected
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sand/70 dark:text-sage-200 text-lg max-w-xl mx-auto mb-8"
            >
              Get exclusive stories, ritual guides, and early access to new
              products.
            </motion.p>
            <Button variant="gold" size="lg">
              Subscribe to Journal
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Blog;
