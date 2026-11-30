import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || form.message.length < 10) {
      setStatus({ type: 'error', text: 'Please complete all required fields with a valid email and message.' });
      return;
    }
    setStatus({ type: 'success', text: 'Thank you. Your enquiry has been validated locally. This demo does not send messages to a backend.' });
  };

  return (
    <main>
      <PageHeader eyebrow="GET IN TOUCH" title="How can we help?" text="Our customer care team is here to answer your healthcare questions." />
      <section className="container contact-grid">
        <div className="contact-info">
          <div className="contact-image"><img src="https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=900&q=90" alt="Pharmacy storefront" /></div>
          <h2>Contact information</h2>
          <div className="contact-list">
            <div><span><Phone /></span><p><strong>Call us</strong><a href="tel:+917008580624">7008580624</a></p></div>
            <div><span><Mail /></span><p><strong>Email us</strong><a href="mailto:umohankudo@gmail.com">umohankudo@gmail.com</a></p></div>
            <div><span><MapPin /></span><p><strong>Visit us</strong>Sirijholi, Gunupur<br />Rayagada, Odisha<br />PIN Code: 764062</p></div>
            <div><span><Clock /></span><p><strong>Business hours</strong>Mon–Sat: 8:00 AM–9:00 PM<br />Sunday: 9:00 AM–6:00 PM</p></div>
          </div>
          <a className="whatsapp-button" href="https://wa.me/917008580624" target="_blank" rel="noreferrer"><MessageCircle size={19} /> Chat on WhatsApp</a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Send an enquiry</h2>
          <div className="form-row"><label>Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" /></label><label>Phone number<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+91" /></label></div>
          <label>Email address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
          <label>Your message<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="How can we help you?" rows="5" /></label>
          {status && <div className={`form-status ${status.type}`}>{status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}{status.text}</div>}
          <button className="button primary" type="submit">Send enquiry</button>
        </form>
      </section>
      <section className="container map-section">
        <div className="map-card">
          <iframe
            title="SAIRAM MEDICAL location in Sirijholi"
            src="https://www.google.com/maps?q=Sirijholi,Gunupur,Rayagada,Odisha,764062&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
          <a
            className="map-address"
            href="https://www.google.com/maps/search/?api=1&query=Sirijholi%2C%20Gunupur%2C%20Rayagada%2C%20Odisha%20764062"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={18} />
            <span><strong>SAIRAM MEDICAL</strong>Sirijholi, Gunupur, Rayagada, Odisha - 764062</span>
          </a>
        </div>
      </section>
    </main>
  );
}
