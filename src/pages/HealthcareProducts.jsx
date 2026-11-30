import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';

export default function HealthcareProducts() {
  return (
    <main>
      <PageHeader eyebrow="WELLNESS STORE" title="Healthcare products" text="Thoughtfully selected essentials for daily care and better wellbeing." />
      <section className="container section healthcare-categories">
        {categories.map((category, index) => (
          <motion.article key={category.title} className="health-category" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
            <div className="health-category-image"><img src={category.image} alt={category.title} loading="lazy" /></div>
            <div><h2>{category.title}</h2><p>{category.description}</p><a href="#healthcare-products">Explore <ArrowRight size={16} /></a></div>
          </motion.article>
        ))}
      </section>
      <section className="soft-section" id="healthcare-products">
        <div className="container section">
          <div className="section-heading"><div><span className="eyebrow-text">Recommended</span><h2>Popular healthcare essentials</h2></div></div>
          <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
        </div>
      </section>
    </main>
  );
}
