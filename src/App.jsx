import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AllMedicines from './pages/AllMedicines';
import HealthcareProducts from './pages/HealthcareProducts';
import ProductDetails from './pages/ProductDetails';
import UploadPrescription from './pages/UploadPrescription';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

export default function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/medicines" element={<AllMedicines />} />
            <Route path="/healthcare" element={<HealthcareProducts />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/prescription" element={<UploadPrescription />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  );
}
