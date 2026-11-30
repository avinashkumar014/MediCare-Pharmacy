import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="page-header">
      <div className="container">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>{title}</motion.h1>
        {text && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.16 }}>{text}</motion.p>}
      </div>
    </section>
  );
}
