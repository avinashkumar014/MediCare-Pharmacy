import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import BrandLogo from './BrandLogo';

const links = [
  ['Home', '/'],
  ['All Medicines', '/medicines'],
  ['Healthcare Products', '/healthcare'],
  ['Upload Prescription', '/prescription'],
  ['About Us', '/about'],
  ['Contact Us', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/medicines?search=${encodeURIComponent(query)}` : '/medicines');
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link className="brand" to="/" aria-label="SAIRAM MEDICAL home" onClick={() => setOpen(false)}>
          <BrandLogo />
          <span><strong>SAIRAM</strong> MEDICAL</span>
        </Link>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              {label}
            </NavLink>
          ))}
        </nav>
        <form className="nav-search" onSubmit={submitSearch}>
          <Search size={17} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search medicines"
            aria-label="Search medicines"
          />
          <button type="submit" aria-label="Submit medicine search">Search</button>
        </form>
        <div className="nav-actions">
          <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
