import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../data/siteConfig';
import { ROOFING_SERVICES } from '../data/services';
import {
  buildWhatsAppUrl,
  formatContactWhatsAppMessage,
  openWhatsAppInquiry,
} from '../utils/whatsapp';
import ServiceAreasSection from '../components/ServiceAreasSection';
import FAQAccordion from '../components/FAQAccordion';
import SectionHeading from '../components/SectionHeading';

const SUBJECT_OPTIONS = [
  'General Roofing Question',
  ...ROOFING_SERVICES.map((s) => s.title),
  'Emergency Storm Tarping',
  'Insurance Claim Assistance',
];

export default function ContactPage() {
  useSEO({
    title: 'Contact Us | Summit Roofing Pro — Dallas, TX',
    description:
      'Contact Summit Roofing Pro in Dallas, Texas by phone, WhatsApp (+923471955507), or online inquiry form. 24/7 emergency storm dispatch available.',
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: SUBJECT_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I would like to speak with a Dallas roofing specialist.`
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = formatContactWhatsAppMessage(formData);
    const whatsappUrl = openWhatsAppInquiry(message);
    setSubmitted({ message, whatsappUrl, name: formData.name.trim() });
  };

  const handleCopy = async () => {
    if (!submitted?.message) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: SUBJECT_OPTIONS[0],
      message: '',
    });
    setErrors({});
    setSubmitted(null);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #FFD500 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD500] text-[#111111] text-xs font-extrabold uppercase tracking-widest">
              Contact Dallas Office
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight">
              Speak Directly With Our Dallas Roofing Team
            </h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Call us, message us immediately on WhatsApp, or send your question below. All website
              inquiries connect directly to our dispatch line at {SITE_CONFIG.whatsappNumberDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#111111] text-white p-7 sm:p-8 space-y-6 shadow-card">
              <h2 className="font-display font-extrabold text-2xl text-[#FFD500]">
                Direct Dispatch & Office Info
              </h2>

              <div className="space-y-5 text-sm">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      Call Directly
                    </span>
                    <span className="text-base font-extrabold text-white">
                      {SITE_CONFIG.whatsappNumberDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFD500]/15 hover:bg-[#FFD500]/25 border border-[#FFD500]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#FFD500] font-bold block">
                      Instant WhatsApp Chat
                    </span>
                    <span className="text-base font-extrabold text-white">
                      Message {SITE_CONFIG.whatsappNumberDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FFD500] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      Email Estimates
                    </span>
                    <span className="text-sm font-bold text-white break-all">{SITE_CONFIG.email}</span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FFD500] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      Dallas Office
                    </span>
                    <span className="text-sm font-semibold text-neutral-200">{SITE_CONFIG.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FFD500] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      Operating Hours
                    </span>
                    <span className="text-sm font-semibold text-neutral-200 block">
                      {SITE_CONFIG.hours}
                    </span>
                    <span className="text-xs font-bold text-[#FFD500] mt-0.5 block">
                      {SITE_CONFIG.emergencyNote}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp-Powered Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-white rounded-3xl border-2 border-[#111111] p-7 sm:p-10 shadow-card space-y-6 animate-fade-up">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-[#111111]">
                      Inquiry Ready for WhatsApp, {submitted.name}!
                    </h3>
                    <p className="text-neutral-600 text-sm sm:text-base mt-1">
                      We opened WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}) with your message
                      ready to send. Use the button below if you need to re-open the chat.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F7F7F5] rounded-2xl border border-neutral-200 p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Message Preview
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-neutral-300"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-neutral-800">
                    {submitted.message}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-sm transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Open WhatsApp & Send Inquiry</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-4 rounded-xl border-2 border-[#111111] text-[#111111] font-bold text-sm hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F7F7F5] rounded-3xl border border-neutral-200 p-7 sm:p-10 space-y-5 shadow-card"
              >
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-[#111111]">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    Submitting this form formats your inquiry and opens WhatsApp directly at{' '}
                    {SITE_CONFIG.whatsappNumberDisplay}.
                  </p>
                </div>

                {Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                    <span>Please complete the required fields below.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-bold text-[#111111] mb-1.5">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD500] ${
                        errors.name ? 'border-red-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-bold text-[#111111] mb-1.5">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(214) 555-0194"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD500] ${
                        errors.phone ? 'border-red-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-bold text-[#111111] mb-1.5">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD500] ${
                        errors.email ? 'border-red-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-bold text-[#111111] mb-1.5">
                      Topic / Service
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD500]"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-[#111111] mb-1.5">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can our Dallas roofing team assist you?"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD500] ${
                      errors.message ? 'border-red-500' : 'border-neutral-300'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-base shadow-md transition-all"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <ServiceAreasSection />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Need Quick Answers?" title="Frequently Asked Questions" />
          <div className="mt-10">
            <FAQAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
