import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Clock, Calendar, ChevronRight, Sparkles } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags?: string[];
}

interface BlogCardProps {
  post: BlogPost;
  className?: string;
  variant?: "default" | "featured" | "compact";
}

/**
 * BlogCard - Editorial-style blog card with hover reveal effects
 * Features:
 * - Image scale and reveal on hover
 * - Category tag with animation
 * - Author and metadata display
 * - Staggered entry animations
 */
export function BlogCard({
  post,
  className = "",
  variant = "default",
}: BlogCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  if (variant === "featured") {
    return <FeaturedBlogCard post={post} className={className} />;
  }

  if (variant === "compact") {
    return <CompactBlogCard post={post} className={className} />;
  }

  return (
    <motion.article
      className={cn("group relative", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={reducedMotion ? {} : { y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6">
        {/* Image */}
        <motion.img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          animate={reducedMotion ? {} : { scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />

        {/* Category badge */}
        <motion.div
          className="absolute top-4 left-4"
          animate={reducedMotion ? {} : { y: isHovered ? -3 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gold-500 text-charcoal">
            <Sparkles size={12} />
            {post.category}
          </span>
        </motion.div>

        {/* Hover overlay content */}
        <AnimatePresence>
          {isHovered && !reducedMotion && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-forest-900/30"
            >
              <motion.div
                initial={{ scale: 0.8, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-md text-white font-medium"
              >
                <span>Read Article</span>
                <ChevronRight size={18} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Metadata */}
        <div className="flex items-center gap-4 mb-3 text-sm text-forest-500 dark:text-sage-300">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl font-semibold text-forest-900 dark:text-ivory mb-3 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-forest-600 dark:text-sage-200 text-sm leading-relaxed mb-4">
          {post.excerpt}
        </p>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
            <span className="text-charcoal text-sm font-medium">
              {post.author.charAt(0)}
            </span>
          </div>
          <span className="text-sm text-forest-700 dark:text-sage-100 font-medium">
            {post.author}
          </span>
        </div>
      </div>

      {/* Decorative border on hover */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: "inset 0 0 0 1px rgba(200, 162, 77, 0.3)",
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.article>
  );
}

/**
 * FeaturedBlogCard - Large featured blog post card
 */
function FeaturedBlogCard({ post, className = "" }: BlogCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={cn("group relative", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={reducedMotion ? {} : { y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image container */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl mb-6">
        {/* Image */}
        <motion.img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          animate={reducedMotion ? {} : { scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-transparent" />

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          {/* Category badge */}
          <motion.div
            className="mb-4"
            animate={reducedMotion ? {} : { y: isHovered ? -3 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium bg-gold-500 text-charcoal">
              <Sparkles size={14} />
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <h3 className="font-heading text-3xl font-semibold text-white mb-4 max-w-2xl">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-white/80 text-lg max-w-xl mb-4">{post.excerpt}</p>

          {/* Author and metadata */}
          <div className="flex items-center gap-6 text-white/70">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-charcoal font-medium">
                  {post.author.charAt(0)}
                </span>
              </div>
              <span>{post.author}</span>
            </div>
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Read more button */}
        <AnimatePresence>
          {isHovered && !reducedMotion && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute top-8 right-8"
            >
              <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/20 backdrop-blur-md text-white font-medium cursor-pointer">
                <span>Read Article</span>
                <ChevronRight size={18} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

/**
 * CompactBlogCard - Small horizontal blog card
 */
function CompactBlogCard({ post, className = "" }: BlogCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={cn("group flex gap-6", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={reducedMotion ? {} : { x: 5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image */}
      <div className="flex-shrink-0 w-32 h-24 lg:w-40 lg:h-28 rounded-xl overflow-hidden">
        <motion.img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          whileHover={reducedMotion ? {} : { scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gold-100 text-gold-600 dark:bg-charcoal-400 dark:text-gold-300 mb-2">
          {post.category}
        </span>

        <h4 className="font-heading font-semibold text-forest-900 dark:text-ivory mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors line-clamp-2">
          {post.title}
        </h4>

        <p className="text-sm text-forest-500 dark:text-sage-300 line-clamp-2 mb-2">
          {post.excerpt}
        </p>

        <span className="text-xs text-forest-400 dark:text-sage-400">
          {post.readTime} read
        </span>
      </div>
    </motion.article>
  );
}

/**
 * BlogGrid - Grid layout for blog posts with stagger animation
 */
export function BlogGrid({
  posts,
  className = "",
  featuredIndex = 0,
}: {
  posts: BlogPost[];
  className?: string;
  featuredIndex?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
        className,
      )}
    >
      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.5,
            delay: reducedMotion ? 0 : index * 0.1,
          }}
        >
          <BlogCard
            post={post}
            variant={index === featuredIndex ? "featured" : "default"}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default {
  BlogCard,
  BlogGrid,
  FeaturedBlogCard,
  CompactBlogCard,
};
