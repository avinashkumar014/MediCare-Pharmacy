import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function AllMedicines() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(1500);

  const filtered = useMemo(() => {
    let result = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || product.category === category) &&
      product.price <= maxPrice
    );
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [search, category, sort, maxPrice]);

  const categories = ['All', ...new Set(products.map((product) => product.category))];

  return (
    <main>
      <PageHeader eyebrow="OUR STORE" title="All medicines" text="Find genuine medicines and everyday healthcare essentials." />
      <section className="container catalog-section">
        <aside className="filters">
          <div className="filter-title"><SlidersHorizontal size={18} /><strong>Filters</strong></div>
          <div className="filter-group"><h3>Category</h3>{categories.map((item) => (
            <label key={item}><input type="radio" name="category" checked={category === item} onChange={() => setCategory(item)} /><span>{item}</span></label>
          ))}</div>
          <div className="filter-group"><h3>Maximum price</h3><input className="range" type="range" min="100" max="1500" step="100" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /><div className="range-label"><span>₹100</span><strong>₹{maxPrice}</strong></div></div>
        </aside>
        <div className="catalog-content">
          <div className="catalog-toolbar">
            <div className="catalog-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search medicines" /></div>
            <div className="sort-control"><span>{filtered.length} products</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
          </div>
          {filtered.length ? <div className="product-grid catalog-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> :
            <div className="empty-state"><Search size={32} /><h2>No medicines found</h2><p>Try a different name or adjust your filters.</p></div>}
        </div>
      </section>
    </main>
  );
}
