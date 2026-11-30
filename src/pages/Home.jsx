import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Truck, Headphones, BadgeIndianRupee, ArrowRight, Star, Upload, HeartPulse } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { categories } from '../data/categories';

export default function Home() {
  const [search, setSearch] = useState('');

  return (
    <main>
      <section className="hero-section">
        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
            <span className="eyebrow"><ShieldCheck size={16} /> Trusted healthcare partner</span>
            <h1>Your health, our <em>priority.</em></h1>
            <p>Genuine medicines and wellness essentials, delivered safely to your doorstep by trusted professionals.</p>
            <div className="hero-search">
              <Search size={20} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search medicines and healthcare products" aria-label="Search products" />
              <Link to={`/medicines${search ? `?search=${encodeURIComponent(search)}` : ''}`}>Search</Link>
            </div>
            <div className="hero-buttons">
              <Link className="button primary" to="/medicines">Shop now <ArrowRight size={18} /></Link>
              <Link className="button secondary" to="/prescription"><Upload size={18} /> Upload prescription</Link>
            </div>
            <div className="hero-trust">
              <div><strong>15k+</strong><span>Happy customers</span></div>
              <div><strong>100%</strong><span>Genuine products</span></div>
              <div><strong>24/7</strong><span>Customer support</span></div>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }}>
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=1100&q=90" alt="Pharmacist preparing healthcare products" />
            </div>
            <motion.div className="floating-card rating-card" animate={{ y: [0, -8, 0] }} transition={{ duration: 3.8, repeat: Infinity }}>
              <span className="float-icon green"><ShieldCheck size={20} /></span>
              <div><strong>Certified Quality</strong><small>Licensed pharmacy care</small></div>
            </motion.div>
            <motion.div className="floating-card delivery-card" animate={{ y: [0, 9, 0] }} transition={{ duration: 4.2, repeat: Infinity }}>
              <span className="float-icon blue"><Truck size={20} /></span>
              <div><strong>Fast delivery</strong><small>At your doorstep</small></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="service-strip">
        <div className="container service-grid">
          {[['/icons/quality.svg', ShieldCheck, 'Genuine & safe', 'Verified pharmacy products'], [null, Truck, 'Fast delivery', 'Safe doorstep delivery'], [null, BadgeIndianRupee, 'Best prices', 'Great savings every day'], [null, Headphones, 'Expert support', 'Friendly care team']].map(([icon, Icon, title, text]) => (
            <div className="service-item" key={title}><span><Icon size={22} /></span><div><strong>{title}</strong><small>{text}</small></div></div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><span className="eyebrow-text">Shop by category</span><h2>Popular healthcare categories</h2></div>
          <Link className="text-link" to="/healthcare">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {categories.slice(0, 6).map((category, index) => (
            <motion.div key={category.title} className="category-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <Link to="/healthcare">
                <div className="category-image"><img src={category.image} alt={category.title} loading="lazy" /></div>
                <div><h3>{category.title}</h3><p>{category.description}</p></div>
                <span className="circle-arrow"><ArrowRight size={17} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow-text">Top choices</span><h2>Best-selling medicines</h2></div>
            <Link className="text-link" to="/medicines">Explore all <ArrowRight size={16} /></Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </div>
        </div>
      </section>

      <section className="container promo-grid">
        <motion.div className="promo-card promo-green" whileHover={{ y: -5 }}>
          <div><span>Wellness essentials</span><h2>Care for every day</h2><p>Save 20% on vitamins and supplements</p><Link to="/healthcare">Shop wellness <ArrowRight size={16} /></Link></div>
          <img src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=88" alt="Vitamin supplements" />
        </motion.div>
        <motion.div className="promo-card promo-blue" whileHover={{ y: -5 }}>
          <div><span>Prescription care</span><h2>Upload. Relax. Refill.</h2><p>Get support from a qualified pharmacist</p><Link to="/prescription">Upload now <ArrowRight size={16} /></Link></div>
          <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=88" alt="Doctor reviewing prescription" />
        </motion.div>
      </section>

      <section className="section container">
        <div className="why-grid">
          <div className="why-image"><img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=90" alt="Healthcare professional in a modern pharmacy" /></div>
          <div className="why-copy">
            <span className="eyebrow-text">Why SAIRAM MEDICAL</span>
            <h2>Healthcare made simple, safe and personal</h2>
            <p>We combine quality products, professional guidance and thoughtful service to make every health decision easier.</p>
            <div className="why-list">
              <div><span><ShieldCheck /></span><div><strong>Quality you can trust</strong><p>Every product is sourced from verified suppliers.</p></div></div>
              <div><span><HeartPulse /></span><div><strong>Professional care</strong><p>Qualified guidance for prescriptions and medicines.</p></div></div>
              <div><span><Truck /></span><div><strong>Reliable delivery</strong><p>Secure packaging and tracked doorstep delivery.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container">
          <div className="section-heading centered"><div><span className="eyebrow-text">Customer stories</span><h2>Trusted by families across India</h2></div></div>
          <div className="testimonial-grid">
            {[
              ['Ananya Sharma', 'Regular customer', 'The service is genuinely reliable. My medicines arrive quickly, securely packed and exactly as ordered.'],
              ['Dr. Rahul Mehta', 'Healthcare professional', 'A well-organized pharmacy experience with clear product information and excellent customer support.'],
              ['Priya Nair', 'Verified buyer', 'Uploading a prescription was simple and the team was courteous and clear throughout the process.'],
            ].map(([name, role, quote], index) => (
              <motion.article key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <div className="stars">{[1,2,3,4,5].map((star) => <Star key={star} size={15} fill="currentColor" />)}</div>
                <p>“{quote}”</p>
                <div className="customer"><div className="avatar">{name[0]}</div><div><strong>{name}</strong><small>{role}</small></div></div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container newsletter-inner">
          <div><span className="eyebrow-text">Stay well informed</span><h2>Health tips and offers in your inbox</h2></div>
          <form onSubmit={(event) => event.preventDefault()}><input type="email" required placeholder="Enter your email address" aria-label="Email address" /><button type="submit">Subscribe <ArrowRight size={16} /></button></form>
        </div>
      </section>
    </main>
  );
}
