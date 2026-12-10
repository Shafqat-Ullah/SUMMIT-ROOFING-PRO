import { useState, useEffect } from 'react';
import {
  Send,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Copy,
  Check,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { ROOFING_SERVICES, PROPERTY_TYPES, CONTACT_METHODS } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatEstimateWhatsAppMessage, openWhatsAppInquiry } from '../utils/whatsapp';

const SERVICE_OPTIONS = [
  ...ROOFING_SERVICES.map((s) => s.title),
  'Free Roof Inspection / Consultation',
];

const MAX_FILES = 4;
const MAX_FILE_SIZE_MB = 8;

export default function EstimateForm({ defaultService = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    service: defaultService || SERVICE_OPTIONS[0],
    propertyType: PROPERTY_TYPES[0],
    preferredContact: CONTACT_METHODS[0],
    description: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [uploadError, setUploadError] = useState('');
  const [submittedResult, setSubmittedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService && SERVICE_OPTIONS.includes(defaultService)) {
      setFormData((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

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

  const handleFileUpload = (e) => {
    setUploadError('');
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const validNewFiles = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setUploadError('Only image files (JPG, PNG, WEBP, HEIC) are supported.');
        continue;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setUploadError(`Each photo must be under ${MAX_FILE_SIZE_MB}MB.`);
        continue;
      }
      validNewFiles.push({
        id: `${file.name}-${file.size}-${Date.now()}`,
        name: file.name,
        sizeKb: Math.round(file.size / 1024),
        previewUrl: URL.createObjectURL(file),
      });
    }

    setUploadedFiles((prev) => {
      const combined = [...prev, ...validNewFiles];
      if (combined.length > MAX_FILES) {
        setUploadError(`Maximum ${MAX_FILES} photos can be attached.`);
        return combined.slice(0, MAX_FILES);
      }
      return combined;
    });

    e.target.value = '';
  };

  const removeFile = (id) => {
    setUploadedFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      nextErrors.address = 'Please enter the property street address or city in TX.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a roofing service.';
    }
    if (!formData.propertyType) {
      nextErrors.propertyType = 'Please select a property type.';
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      nextErrors.description = 'Please describe your roofing issue or project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`estimate-${firstKey}`);
      if (firstEl) firstEl.focus();
      return;
    }

    const message = formatEstimateWhatsAppMessage(formData, uploadedFiles);
    // Open WhatsApp synchronously inside user submit gesture so popups are never blocked
    const whatsappUrl = openWhatsAppInquiry(message);

    setSubmittedResult({
      message,
      whatsappUrl,
      customerName: formData.fullName.trim(),
      service: formData.service,
    });
  };

  const handleCopy = async () => {
    if (!submittedResult?.message) return;
    try {
      await navigator.clipboard.writeText(submittedResult.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    uploadedFiles.forEach((f) => {
      if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
    });
    setUploadedFiles([]);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      address: '',
      service: defaultService || SERVICE_OPTIONS[0],
      propertyType: PROPERTY_TYPES[0],
      preferredContact: CONTACT_METHODS[0],
      description: '',
    });
    setErrors({});
    setUploadError('');
    setSubmittedResult(null);
  };

  if (submittedResult) {
    return (
      <div className="bg-white rounded-3xl border-2 border-[#111111] p-6 sm:p-10 shadow-card space-y-6 animate-fade-up">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFD500] text-[#111111] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-neutral-500">
              WhatsApp Estimate Ready
            </span>
            <h3 className="font-display font-extrabold text-2xl text-[#111111] mt-1">
              Thank You, {submittedResult.customerName}!
            </h3>
            <p className="text-neutral-600 text-sm sm:text-base mt-1.5">
              Your inquiry for <strong className="text-[#111111]">{submittedResult.service}</strong> has been
              formatted and launched in WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}). Tap the button below if
              WhatsApp did not open automatically.
            </p>
          </div>
        </div>

        <div className="bg-[#F7F7F5] rounded-2xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Pre-Filled WhatsApp Message
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-neutral-300 hover:border-[#111111] text-[#111111] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Message'}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-neutral-800 leading-relaxed">
            {submittedResult.message}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-base shadow-md transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Send Inquiry in WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-4 rounded-xl border-2 border-[#111111] text-[#111111] font-bold text-sm hover:bg-[#111111] hover:text-white transition-colors"
          >
            New Estimate Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl border border-neutral-200 shadow-card p-6 sm:p-10 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-neutral-200">
        <div>
          <h3 className="font-display font-extrabold text-2xl text-[#111111]">
            Request Your Free Roofing Estimate
          </h3>
          <p className="text-sm text-neutral-600 mt-1">
            All requests go directly to our Dallas roofing estimator via WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}).
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD500]/20 text-[#111111] text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>No-Obligation Quote</span>
        </span>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
          <div>
            <p className="font-bold">Please review the highlighted fields below before sending.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label htmlFor="estimate-fullName" className="block text-sm font-bold text-[#111111] mb-1.5">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="estimate-fullName"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g., Johnathan Miller"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] transition ${
              errors.fullName ? 'border-red-500' : 'border-neutral-300 focus:border-[#111111]'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="estimate-phone" className="block text-sm font-bold text-[#111111] mb-1.5">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="estimate-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g., (214) 555-0194"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] transition ${
              errors.phone ? 'border-red-500' : 'border-neutral-300 focus:border-[#111111]'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="estimate-email" className="block text-sm font-bold text-[#111111] mb-1.5">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="estimate-email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., john.miller@email.com"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] transition ${
              errors.email ? 'border-red-500' : 'border-neutral-300 focus:border-[#111111]'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        {/* Property Address */}
        <div>
          <label htmlFor="estimate-address" className="block text-sm font-bold text-[#111111] mb-1.5">
            Property Address <span className="text-red-600">*</span>
          </label>
          <input
            id="estimate-address"
            name="address"
            type="text"
            required
            value={formData.address}
            onChange={handleChange}
            placeholder="Street Address, Dallas, TX"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] transition ${
              errors.address ? 'border-red-500' : 'border-neutral-300 focus:border-[#111111]'
            }`}
          />
          {errors.address && <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>}
        </div>

        {/* Roofing Service */}
        <div>
          <label htmlFor="estimate-service" className="block text-sm font-bold text-[#111111] mb-1.5">
            Roofing Service <span className="text-red-600">*</span>
          </label>
          <select
            id="estimate-service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] focus:border-[#111111]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label htmlFor="estimate-propertyType" className="block text-sm font-bold text-[#111111] mb-1.5">
            Property Type <span className="text-red-600">*</span>
          </label>
          <select
            id="estimate-propertyType"
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] focus:border-[#111111]"
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Preferred Contact Method */}
      <div>
        <span className="block text-sm font-bold text-[#111111] mb-2">
          Preferred Contact Method <span className="text-red-600">*</span>
        </span>
        <div className="grid grid-cols-3 gap-3">
          {CONTACT_METHODS.map((method) => {
            const active = formData.preferredContact === method;
            return (
              <label
                key={method}
                className={`cursor-pointer flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm font-bold transition-all ${
                  active
                    ? 'bg-[#111111] text-[#FFD500] border-[#111111] shadow-sm'
                    : 'bg-white text-[#111111] border-neutral-300 hover:border-[#111111]'
                }`}
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={method}
                  checked={active}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span>{method}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label htmlFor="estimate-description" className="block text-sm font-bold text-[#111111] mb-1.5">
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="estimate-description"
          name="description"
          rows={4}
          required
          value={formData.description}
          onChange={handleChange}
          placeholder="Tell us about your roof age, any active leaks, storm/hail damage, approximate square footage, or preferred timeline..."
          className={`w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD500] transition ${
            errors.description ? 'border-red-500' : 'border-neutral-300 focus:border-[#111111]'
          }`}
        />
        {errors.description && <p className="mt-1 text-xs font-medium text-red-600">{errors.description}</p>}
      </div>

      {/* Optional Image Upload */}
      <div>
        <span className="block text-sm font-bold text-[#111111] mb-1.5">
          Upload Roof Photos <span className="text-neutral-500 font-normal">(Optional — up to 4 images)</span>
        </span>
        <label className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-neutral-300 hover:border-[#111111] rounded-2xl bg-[#F7F7F5] cursor-pointer transition-colors text-center">
          <Upload className="w-6 h-6 text-[#111111] mb-2" />
          <span className="text-sm font-semibold text-[#111111]">
            Click to upload photos of your roof or storm damage
          </span>
          <span className="text-xs text-neutral-500 mt-1">
            JPG, PNG or WEBP up to {MAX_FILE_SIZE_MB}MB each (photo names are included in your WhatsApp summary)
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="sr-only"
          />
        </label>

        {uploadError && <p className="mt-1.5 text-xs font-medium text-red-600">{uploadError}</p>}

        {uploadedFiles.length > 0 && (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="relative rounded-xl overflow-hidden border border-neutral-200 bg-white group"
              >
                <img src={file.previewUrl} alt={file.name} className="w-full h-24 object-cover" />
                <button
                  type="button"
                  onClick={() => removeFile(file.id)}
                  aria-label={`Remove ${file.name}`}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#111111]/80 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="px-2 py-1.5 text-[11px] text-neutral-700 truncate flex items-center gap-1">
                  <ImageIcon className="w-3 h-3 shrink-0 text-neutral-400" />
                  <span className="truncate">{file.name}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit Action */}
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-extrabold text-base shadow-lg hover:shadow-xl transition-all"
      >
        <Send className="w-5 h-5" />
        <span>Send Inquiry</span>
      </button>

      <p className="text-center text-xs text-neutral-500">
        Clicking <strong>Send Inquiry</strong> validates your request and opens WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}) with your complete project summary pre-filled.
      </p>
    </form>
  );
}
