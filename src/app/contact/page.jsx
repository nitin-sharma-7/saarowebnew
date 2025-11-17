"use client";
import { useState } from 'react';



export default function ContactPage() {
  const [form, setForm] = useState({ name: '', tel: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ submitting: false, success: false });

  const validate = () => {
    const e = {};
    if (!form.name?.trim()) e.name = 'Please enter your full name.';
    if (!form.tel?.trim()) e.tel = 'Please enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.message?.trim()) e.message = 'Please add a short message.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ submitting: true, success: false });
    try {
      // TODO: Integrate with API/CRM endpoint
      await new Promise((r) => setTimeout(r, 800));
      setStatus({ submitting: false, success: true });
      setForm({ name: '', tel: '', email: '', message: '' });
      setErrors({});
    } catch (_) {
      setStatus({ submitting: false, success: false });
    }
  };

  return (
    <main className="max-w-screen-xl mx-auto px-4 md:px-20 py-10">
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">Contact Us</h1>
      <p className="text-gray-600 mb-8">We’re here to help. Reach out for appointments, queries, or support.</p>
      {status.success && (
        <div role="status" aria-live="polite" className="mb-6 rounded-md border border-green-200 bg-green-50 text-green-800 px-4 py-3">
          Thank you! Your message has been sent. Our care team will contact you shortly.
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border rounded-lg p-6">
          <form className="space-y-4" noValidate onSubmit={onSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-sm text-gray-700">
                <span className="sr-only">Full Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  autoComplete="name"
                  value={form.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`border rounded-md px-3 py-2 w-full ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </label>
              <label className="block text-sm text-gray-700">
                <span className="sr-only">Phone</span>
                <input
                  type="tel"
                  name="tel"
                  placeholder="Phone"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.tel}
                  onChange={onChange}
                  aria-invalid={!!errors.tel}
                  aria-describedby={errors.tel ? 'tel-error' : undefined}
                  className={`border rounded-md px-3 py-2 w-full ${errors.tel ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.tel && (
                  <p id="tel-error" className="mt-1 text-xs text-red-600">{errors.tel}</p>
                )}
              </label>
            </div>
            <label className="block text-sm text-gray-700">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`border rounded-md px-3 py-2 w-full ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </label>
            <label className="block text-sm text-gray-700">
              <span className="sr-only">Message</span>
              <textarea
                name="message"
                placeholder="How can we help you?"
                rows={5}
                value={form.message}
                onChange={onChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`border rounded-md px-3 py-2 w-full ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-red-600">{errors.message}</p>
              )}
            </label>
            <button
              type="submit"
              disabled={status.submitting}
              className={`bg-[#8F6CB4] text-white rounded-full px-5 py-2 disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {status.submitting ? 'Submitting…' : 'Submit'}
            </button>
          </form>
        </div>
        <div className="bg-white border rounded-lg p-6 space-y-2">
          <p className="font-medium">Phone</p>
          <a href="tel:+9187086478089" className="text-[#8F6CB4] font-medium">+91 87086478089</a>
          <p className="font-medium mt-4">Email</p>
          <a href="mailto:hello@saaro.health" className="text-[#8F6CB4] font-medium">hello@saaro.health</a>
        </div>
      </div>
    </main>
  );
}