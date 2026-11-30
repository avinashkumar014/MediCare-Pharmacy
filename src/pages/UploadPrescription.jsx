import { useRef, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function UploadPrescription() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState(null);

  const acceptFile = (selected) => {
    if (!selected) return;
    const valid = ['image/jpeg', 'image/png', 'application/pdf'].includes(selected.type);
    if (!valid) {
      setStatus({ type: 'error', text: 'Please upload a JPG, JPEG, PNG or PDF file.' });
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setStatus({ type: 'error', text: 'File size must be less than 10 MB.' });
      return;
    }
    setFile(selected);
    setStatus(null);
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[0-9+\s-]{10,15}$/.test(form.phone) || !file) {
      setStatus({ type: 'error', text: 'Please add your name, a valid phone number and prescription file.' });
      return;
    }
    setStatus({ type: 'success', text: 'Preview prepared successfully. This is a frontend demo; no file has been sent to a pharmacy.' });
  };

  return (
    <main>
      <PageHeader eyebrow="PRESCRIPTION CARE" title="Upload your prescription" text="Share your prescription details securely for pharmacist review." />
      <section className="container prescription-grid">
        <div className="prescription-info">
          <div className="prescription-visual"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=90" alt="Doctor reviewing a medical prescription" /></div>
          <h2>Simple, private and convenient</h2>
          <div className="prescription-steps">
            <div><span>1</span><div><strong>Upload prescription</strong><p>JPG, PNG or PDF up to 10 MB</p></div></div>
            <div><span>2</span><div><strong>Qualified review</strong><p>A licensed pharmacist will verify the document</p></div></div>
            <div><span>3</span><div><strong>Safe fulfilment</strong><p>Prescription medicines are dispensed only after review</p></div></div>
          </div>
          <div className="pharmacist-note"><ShieldCheck size={20} /><p><strong>Safety first.</strong> Prescriptions must be reviewed by an appropriately qualified pharmacist before dispensing prescription medicines.</p></div>
        </div>
        <form className="prescription-form" onSubmit={submit}>
          <h2>Prescription details</h2>
          <div
            className={file ? 'upload-zone has-file' : 'upload-zone'}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => { event.preventDefault(); acceptFile(event.dataTransfer.files[0]); }}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
          >
            <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(event) => acceptFile(event.target.files[0])} hidden />
            {file ? (
              <><span className="file-icon"><FileText size={28} /></span><strong>{file.name}</strong><small>{(file.size / 1024).toFixed(1)} KB · Click to replace</small></>
            ) : (
              <><span className="file-icon"><UploadCloud size={28} /></span><strong>Drag and drop your prescription</strong><small>or click to browse · JPG, JPEG, PNG, PDF</small></>
            )}
          </div>
          <label>Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter your full name" /></label>
          <label>Phone number<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="7008580624" /></label>
          {status && <div className={`form-status ${status.type}`}>{status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}{status.text}</div>}
          <button className="button primary prescription-submit" type="submit">Submit for review <UploadCloud size={18} /></button>
          <small className="privacy-note">Your information is used only to support this demo experience.</small>
        </form>
      </section>
    </main>
  );
}
