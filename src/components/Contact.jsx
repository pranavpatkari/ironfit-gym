import { useState } from 'react';

const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Replace with real number ex: 919876543210

function Contact() {
  const [status, setStatus] = useState('');

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const service = e.target.service.value;
    const message = `Hi IronFit! 👋%0AMy name is ${name}.%0AI'm interested in: ${service}.%0ACan you share more details?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleEmail = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData(e.target);
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    });
    if (res.ok) { setStatus('sent'); e.target.reset(); }
    else setStatus('error');
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="section-title">Get In <span>Touch</span></h2>
      <p className="section-sub">Choose how you'd like to reach us</p>

      <div className="contact-grid">

        {/* ── WhatsApp (Primary) ── */}
        <div className="contact-card whatsapp-card">
          <div className="contact-card-header">
            <div className="contact-icon whatsapp-icon">💬</div>
            <div>
              <h3>WhatsApp Us</h3>
              <p>Fastest response — usually within minutes</p>
            </div>
            <span className="badge-primary">Recommended</span>
          </div>

          <form className="contact-form" onSubmit={handleWhatsApp}>
            <input type="text" name="name" placeholder="Your Name" required />
            <select name="service" required>
              <option value="">I'm interested in...</option>
              <option value="Basic Membership">Basic Membership — ₹999/mo</option>
              <option value="Pro Membership">Pro Membership — ₹1,799/mo</option>
              <option value="Elite Membership">Elite Membership — ₹2,999/mo</option>
              <option value="Personal Training">Personal Training</option>
              <option value="Free Trial">Free Trial</option>
              <option value="General Enquiry">General Enquiry</option>
            </select>
            <button type="submit" className="btn-whatsapp">
              💬 Open WhatsApp Chat
            </button>
          </form>

          <div className="whatsapp-info">
            <span>📞 +91 XXXXX XXXXX</span>
            <span>🕐 Available 6am – 10pm</span>
          </div>
        </div>

        {/* ── Email (Secondary) ── */}
        <div className="contact-card email-card">
          <div className="contact-card-header">
            <div className="contact-icon email-icon">✉️</div>
            <div>
              <h3>Send a Message</h3>
              <p>We'll reply within 24 hours</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleEmail}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="tel" name="phone" placeholder="Your Phone Number" />
            <textarea rows="4" name="message" placeholder="Your Message" required />

            {status === 'sending' && <p className="form-msg sending">Sending...</p>}
            {status === 'sent' && <p className="form-msg success">✅ Message sent! We'll reply soon.</p>}
            {status === 'error' && <p className="form-msg error">❌ Something went wrong. Try again.</p>}

            <button type="submit" className="btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
