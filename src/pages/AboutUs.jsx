import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Sparkles, Stethoscope } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function AboutUs() {
  return (
    <main>
      <PageHeader eyebrow="ABOUT SAIRAM MEDICAL" title="Healthcare with a human touch" text="Making trusted pharmacy care accessible, reassuring and convenient." />
      <section className="container about-intro">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span className="eyebrow-text">Who we are</span><h2>A healthier tomorrow begins with better care today</h2><p>SAIRAM MEDICAL is a modern online medical store built around trust, transparency and everyday convenience. We bring genuine medicines and healthcare essentials together with attentive customer support.</p><p>Our commitment is to make health decisions simpler while maintaining the high standards of safety and professional pharmacy care.</p></motion.div>
        <motion.div className="about-image" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}><img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=90" alt="Professional pharmacists in a modern pharmacy" /></motion.div>
      </section>
      <section className="soft-section"><div className="container mission-grid">
        <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span><Sparkles /></span><h2>Our mission</h2><p>To provide safe, affordable and convenient access to quality healthcare products, supported by informed professional service.</p></motion.article>
        <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}><span><Stethoscope /></span><h2>Our vision</h2><p>To become the most trusted digital healthcare companion for families, with care that feels personal at every step.</p></motion.article>
      </div></section>
      <section className="container section why-about">
        <div className="section-heading centered"><div><span className="eyebrow-text">Our commitment</span><h2>Quality and care you can rely on</h2></div></div>
        <div className="commitment-grid">
          <div><span><ShieldCheck /></span><h3>Verified quality</h3><p>Products sourced from trusted, established suppliers.</p></div>
          <div><span><HeartHandshake /></span><h3>Customer-first care</h3><p>Friendly support that listens and responds clearly.</p></div>
          <div><span><Stethoscope /></span><h3>Professional standards</h3><p>Qualified pharmacy review for prescription requirements.</p></div>
          <div><span><Sparkles /></span><h3>Privacy & safety</h3><p>Thoughtful handling of every health-related interaction.</p></div>
        </div>
      </section>
      <section className="container about-banner"><img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1400&q=90" alt="Modern pharmacy interior" /><div><span>Here for your health</span><h2>Support you can count on, every day</h2><p>Our customer care team is ready to answer questions and guide you to the right information.</p></div></section>
    </main>
  );
}
