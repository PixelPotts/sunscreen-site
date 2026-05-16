"use client";

import { useState } from "react";

export default function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, this would POST to an API endpoint
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <svg className="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <h3 className="text-xl font-bold text-green-800 mb-2">Thank You!</h3>
        <p className="text-green-700">
          We&apos;ve received your request. A team member will contact you within 24 hours to schedule your free estimate.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-1">
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-1">
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-1">
          Service Needed
        </label>
        <select
          id="service"
          name="service"
          className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
        >
          <option value="">Select a service...</option>
          <option value="window">Window Sun Screens</option>
          <option value="patio">Patio Shade Screens</option>
          <option value="doors">Screen Doors</option>
          <option value="carport">Carport Screens</option>
          <option value="rescreen">Re-Screening</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="windows" className="block text-sm font-medium text-neutral-700 mb-1">
          Approximate Number of Windows
        </label>
        <select
          id="windows"
          name="windows"
          className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
        >
          <option value="">Select...</option>
          <option value="1-5">1-5 windows</option>
          <option value="6-10">6-10 windows</option>
          <option value="11-15">11-15 windows</option>
          <option value="16-20">16-20 windows</option>
          <option value="20+">20+ windows</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
          Additional Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
          placeholder="Tell us about your project..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 rounded-md text-lg transition-colors"
      >
        Get My Free Estimate
      </button>

      <p className="text-xs text-neutral-500 text-center">
        No obligation. We typically respond within 24 hours.
      </p>
    </form>
  );
}
