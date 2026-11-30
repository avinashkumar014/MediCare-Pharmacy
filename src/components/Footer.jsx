import { Link } from 'react-router-dom';
import { Globe, Camera, BriefcaseBusiness, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand light" to="/">
            <BrandLogo light />
            <span><strong>SAIRAM</strong> MEDICAL</span>
          </Link>
          <p>Your trusted partner for quality medicines and everyday healthcare essentials.</p>
          <div className="socials">
            <a href="#" aria-label="Facebook"><Globe size={18} /></a>
            <a href="#" aria-label="Instagram"><Camera size={18} /></a>
            <a href="#" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a>
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          <Link to="/medicines">All Medicines</Link>
          <Link to="/healthcare">Healthcare Products</Link>
          <Link to="/prescription">Upload Prescription</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h4>Customer care</h4>
          <Link to="/contact">Contact Us</Link>
          <a href="#">Delivery Information</a>
          <a href="#">Returns & Refunds</a>
          <a href="#">Privacy Policy</a>
        </div>
        <div className="footer-contact">
          <h4>Get in touch</h4>
          <p><Phone size={16} /> 7008580624</p>
          <p><Mail size={16} /> umohankudo@gmail.com</p>
          <p><MapPin size={16} /> Sirijholi, Gunupur, Rayagada, Odisha - 764062</p>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© 2026 SAIRAM MEDICAL. All rights reserved.</span>
        <span>Secure & confidential healthcare</span>
      </div>
    </footer>
  );
}
