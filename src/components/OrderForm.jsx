import React, { useState } from 'react';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwK7asxtX46mTY8qUyl1rdEihIFQdBOZ0YJX-H6wdlrreY7xMkJnVaoYKe-gxlTYFg8/exec';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);

    try {
      // Build query string
      const params = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });

      // Make GET request to Google Apps Script
      await fetch(`${SCRIPT_URL}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors',
      });

      // Success
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your request has been submitted. We\'ll be in touch soon.',
      });
      
      // Reset form
      setFormData({ name: '', email: '', phone: '' });

      // Reset message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'There was an error submitting your request. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name and Email Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold tracking-widest uppercase text-grey-brown">
            YOUR NAME
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full border border-border-color rounded-none px-4 py-3 text-sm font-sans placeholder-grey-brown focus:outline-none focus:border-dark-brown transition-colors bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold tracking-widest uppercase text-grey-brown">
            EMAIL ADDRESS
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full border border-border-color rounded-none px-4 py-3 text-sm font-sans placeholder-grey-brown focus:outline-none focus:border-dark-brown transition-colors bg-white"
            required
          />
        </div>
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <label className="text-xs font-bold tracking-widest uppercase text-grey-brown">
          PHONE NUMBER
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="w-full border border-border-color rounded-none px-4 py-3 text-sm font-sans placeholder-grey-brown focus:outline-none focus:border-dark-brown transition-colors bg-white"
          required
        />
      </div>

      {/* Status Messages */}
      {submitStatus && (
        <div className={`p-4 rounded text-sm font-sans ${
          submitStatus.type === 'success'
            ? 'bg-green-50 text-green-800 border border-green-200'
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {submitStatus.message}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-dark-brown text-white py-4 font-sans font-medium text-sm uppercase tracking-widest hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all rounded"
      >
        {submitting ? 'SUBMITTING...' : 'REQUEST MY ORDER'}
      </button>

      {/* Security Message */}
      <p className="text-center text-xs text-grey-brown flex items-center justify-center gap-2">
        <span>🔒</span>
        Your information is safe with our master bakers.
      </p>
    </form>
  );
};

export default OrderForm;
