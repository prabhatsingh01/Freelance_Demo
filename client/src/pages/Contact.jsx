import { useState } from 'react';

const services = ['Business website', 'Web app', 'Online store', 'Fix or improve my site', 'Not sure yet'];
const empty = { name: '', email: '', service: services[0], message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send your message.');
      setForm(empty);
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <section className="contact">
        <h1>Message sent</h1>
        <p>Thanks! We will reply to your email within one working day.</p>
        <button className="btn" onClick={() => setStatus('idle')}>Send another message</button>
      </section>
    );
  }

  return (
    <section className="contact">
      <h1>Tell us about your project</h1>
      <p>Share a few details and we will get back to you within one working day.</p>
      <form onSubmit={submit}>
        <label>Your name
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={update} required />
        </label>
        <label>What do you need?
          <select name="service" value={form.service} onChange={update}>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Project details
          <textarea name="message" rows="5" value={form.message} onChange={update} required />
        </label>
        {status === 'error' && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </section>
  );
}
