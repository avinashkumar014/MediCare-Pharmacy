import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, ShieldCheck, Truck, RotateCcw, Star } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id)) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const { addToCart } = useCart();

  return (
    <main>
      <section className="container breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/medicines">All Medicines</Link><span>/</span><strong>{product.name}</strong></section>
      <section className="container detail-grid">
        <div className="detail-gallery">
          <div className="detail-main-image"><img src={activeImage} alt={product.name} /></div>
          <div className="thumbnail-row">{product.gallery.map((image) => (
            <button key={image} className={activeImage === image ? 'active' : ''} onClick={() => setActiveImage(image)}><img src={image} alt={`${product.name} view`} /></button>
          ))}</div>
        </div>
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-brand"><strong>{product.brand}</strong><span><Star size={14} fill="currentColor" /> 4.8 (124 reviews)</span></div>
          <div className="detail-price"><strong>₹{product.price}</strong>{product.oldPrice && <del>₹{product.oldPrice}</del>}<span>{Math.round((1 - product.price / product.oldPrice) * 100)}% off</span></div>
          <div className="availability"><span></span>{product.availability}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-pack"><strong>Pack size</strong><span>{product.pack}</span></div>
          <div className="purchase-row">
            <div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div>
            <button className="button primary detail-add" onClick={() => addToCart(product, quantity)}><ShoppingBag size={19} /> Add to cart</button>
          </div>
          <div className="detail-benefits">
            <div><Truck size={21} /><span><strong>Fast delivery</strong><small>Available in 1-2 days</small></span></div>
            <div><ShieldCheck size={21} /><span><strong>Quality assured</strong><small>Verified & genuine</small></span></div>
            <div><RotateCcw size={21} /><span><strong>Easy support</strong><small>Helpful care team</small></span></div>
          </div>
        </div>
      </section>
      <section className="container detail-extra">
        <h2>Product information</h2>
        <div className="info-table"><div><strong>Brand</strong><span>{product.brand}</span></div><div><strong>Category</strong><span>{product.category}</span></div><div><strong>Pack size</strong><span>{product.pack}</span></div><div><strong>Availability</strong><span>{product.availability}</span></div></div>
      </section>
      <section className="soft-section"><div className="container section"><div className="section-heading"><div><span className="eyebrow-text">You may also like</span><h2>Related products</h2></div></div><div className="product-grid">{products.filter((item) => item.id !== product.id).slice(0, 4).map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div></div></section>
    </main>
  );
}
