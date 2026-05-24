"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  location: string;
  budget: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  location: "",
  budget: "",
};

export default function SubmitForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!showThankYou) return;

    const timeout = window.setTimeout(() => {
      setShowThankYou(false);
    }, 4500);

    return () => window.clearTimeout(timeout);
  }, [showThankYou]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit-property", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your request right now.");
      }

      setForm(initialForm);
      setShowThankYou(true);
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Unable to submit your request right now.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="submit-inner">
      <div className="submit-content">
        <p className="section-eyebrow">Sell Property</p>
        <h2 className="section-title">
          List Your Property <em>Today.</em>
        </h2>
        <p className="submit-body">
          Submit your property details and our team will connect with verified
          buyers from our network.
        </p>
      </div>

      <div className="form-card">
        <h3>Property Details</h3>
        <p className="form-card-sub">
          Fill in your details and we will get back to you shortly.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="propertyType">Property Type</label>
              <input
                id="propertyType"
                name="propertyType"
                type="text"
                placeholder="Property Type"
                value={form.propertyType}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="budget">Expected Budget</label>
              <input
                id="budget"
                name="budget"
                type="text"
                placeholder="Expected Budget"
                value={form.budget}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="form-submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Submit Property"}
          </button>

          {error ? <p className="form-error">{error}</p> : null}
        </form>
      </div>

      <AnimatePresence>
        {showThankYou ? (
          <motion.div
            className="thank-you-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowThankYou(false)}
          >
            <motion.div
              className="thank-you-modal"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="thank-you-icon" aria-hidden="true">
                ✓
              </div>
              <p className="thank-you-title">Thank You</p>
              <p className="thank-you-message">
                Your property details are received securely. Our team will review
                them and get back to you shortly with the next steps.
              </p>
              <p className="thank-you-trust">
                Trusted guidance. Verified buyers. Premium service.
              </p>
              <button
                type="button"
                className="thank-you-close"
                onClick={() => setShowThankYou(false)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
