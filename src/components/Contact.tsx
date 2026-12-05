import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';
import { MagneticWrapper, WordReveal, ParallaxShape } from './MotionPrimitives';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }

    setErrorMsg(null);
    setStatus('submitting');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9660fd8a-0f7d-4f9a-91a2-aa6b4ce3e142',
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'Portfolio Inquiry',
          message: formData.message.trim(),
        }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const contactBackdrop = (
    <ParallaxShape
      offset={30}
      rotateRange={[6, -8]}
      className="absolute -top-12 right-10 w-64 h-64 opacity-15 hidden md:block"
    >
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
        <path
          d="M20,80 C20,35 140,35 140,80 C140,125 20,125 20,80 Z"
          stroke="var(--coral)"
          strokeWidth="3"
        />
      </svg>
    </ParallaxShape>
  );

  return (
    <StackingPanel
      id="contact"
      ariaLabelledBy="contact-heading"
      zIndex={60}
      backgroundColor="var(--surface-alt)"
      className="text-left"
      decorativeBackdrop={contactBackdrop}
    >
      {/* Banner Card */}
      <RevealCard>
        <div className="card-3d rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: 'var(--primary)' }}
            >
              06 / CONTACT
            </span>
            <h2 id="contact-heading" className="font-display font-bold text-3xl md:text-4xl">
              <WordReveal
                text="Available for professional opportunities."
                highlightWords={['professional', 'opportunities']}
              />
            </h2>
            <div className="flex flex-col gap-1.5 text-sm pt-1" style={{ color: 'var(--text-muted)' }}>
              <p className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4" style={{ color: 'var(--primary)' }} aria-hidden="true" />
                <span>
                  Email: <strong style={{ color: 'var(--text)' }}>{PERSONAL_INFO.contact.email}</strong>
                </span>
              </p>
              <p className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4" style={{ color: 'var(--secondary)' }} aria-hidden="true" />
                <span>
                  Phone: <strong style={{ color: 'var(--text)' }}>+91 {PERSONAL_INFO.contact.phone}</strong>
                </span>
              </p>
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: 'var(--coral)' }} aria-hidden="true" />
                <span>
                  Location: <strong style={{ color: 'var(--text)' }}>{PERSONAL_INFO.contact.location}</strong>
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticWrapper>
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="inline-block px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Contact Me
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={PERSONAL_INFO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-3.5 rounded-xl font-semibold text-sm border-2 transition-transform hover:-translate-y-0.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                LinkedIn ↗
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-3.5 rounded-xl font-semibold text-sm border-2 transition-transform hover:-translate-y-0.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                GitHub ↗
              </a>
            </MagneticWrapper>
          </div>
        </div>
      </RevealCard>

      {/* Interactive Message Form */}
      <RevealCard delay={0.1}>
        <div className="card-3d rounded-3xl p-8">
          {status === 'success' ? (
            <div className="py-8 text-center flex flex-col items-center gap-3">
              <CheckCircle2 className="w-10 h-10" style={{ color: 'var(--primary)' }} aria-hidden="true" />
              <h3 className="font-display font-bold text-2xl">Message Sent Successfully</h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Thank you for reaching out. I will get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-display font-bold text-xl mb-2">Send a Direct Message</h3>

              {errorMsg && (
                <p className="text-xs font-semibold" style={{ color: 'var(--coral)' }}>
                  {errorMsg}
                </p>
              )}

              {status === 'fallback' && (
                <div
                  className="p-4 rounded-xl border-2 flex flex-wrap items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Form delivery could not complete directly. Open your email client with the message pre-filled:
                  </p>
                  <a
                    href={buildMailtoUrl()}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    Open Email Client ↗
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--text)' }}
                />
                <input
                  type="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--text)' }}
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--text)' }}
              />

              <textarea
                rows={4}
                placeholder="Your Message *"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none resize-y"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--text)' }}
              />

              <MagneticWrapper>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </MagneticWrapper>
            </form>
          )}
        </div>
      </RevealCard>
    </StackingPanel>
  );
};
