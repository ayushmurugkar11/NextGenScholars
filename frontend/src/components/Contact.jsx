import React, { useState } from 'react';
import Arrow from './Arrow';

export default function Contact() {
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const configuredNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '918788534589').replace(/\D/g, '');
  const number = /^[1-9]\d{7,14}$/.test(configuredNumber) ? configuredNumber : '';

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = `Hello NextGen Scholars Academy,\n\nName: ${form.get('name').trim()}\nEmail: ${form.get('email').trim()}\nSubject: ${form.get('subject').trim()}\n\n${form.get('message').trim()}`;
    const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return <section className="contact section" id="contact">
    <div className="contact-copy"><div className="eyebrow">GET IN TOUCH</div><h2>Have a question?</h2><p>Curious about study materials or need help getting started? Send us a message on WhatsApp.</p></div>
    <form onSubmit={submit}>
      <div className="form-row"><label>Your name<input name="name" required maxLength="120" placeholder="Full name"/></label><label>Email address<input name="email" type="email" required maxLength="254" placeholder="you@example.com"/></label></div>
      <label>Subject<input name="subject" required maxLength="160" placeholder="What is this about?"/></label>
      <label>Message<textarea name="message" required maxLength="5000" rows="4" placeholder="Tell us how we can help"/></label>
      <button className="button dark">Continue to WhatsApp <Arrow/></button>
      {!number && <p className="status">WhatsApp will ask you to choose a recipient.</p>}
      {whatsappUrl && <p role="status" className="status">Your message is ready. Send it in WhatsApp. <a className="card-link" href={whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp again <Arrow diagonal/></a></p>}
    </form>
  </section>;
}
