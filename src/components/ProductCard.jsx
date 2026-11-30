import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.35) }}
    >
      <Link className="product-image" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        <span className="discount-badge">{product.oldPrice ? `${Math.round((1 - product.price / product.oldPrice) * 100)}% OFF` : 'Popular'}</span>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <div className="product-meta">
          <span className="rating"><Star size={14} fill="currentColor" /> 4.8</span>
          <span>{product.pack}</span>
        </div>
        <div className="product-bottom">
          <div className="price"><strong>₹{product.price}</strong>{product.oldPrice && <del>₹{product.oldPrice}</del>}</div>
          <button className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
