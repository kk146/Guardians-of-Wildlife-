import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaQuestionCircle,
  FaExclamationCircle,
} from 'react-icons/fa';
import Accordion from '../components/Accordion';
import { submitContactQuery } from '../redux/actions/userActions';
import { validateContactForm } from '../utils/validation';

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How do I report an injured or ill-treated wild animal anonymously?',
    answer:
      'You can call our 24/7 toll-free Wildlife Rescue Helpline at 1800-11-9453 or submit a report using the Contact Us form below by selecting the "Anonymous Wildlife Cruelty / Rescue Report" category. Your personal contact information is kept strictly confidential.',
  },
  {
    id: 'faq-2',
    question: 'Why is an India Identity Card (Aadhaar) required for Indian citizen volunteers?',
    answer:
      'Volunteers participating in field conservation drives, bird censuses, and forest reserve cleanups require official verification for entry into protected wildlife sanctuaries under State Forest Department safety protocols.',
  },
  {
    id: 'faq-3',
    question: 'How does symbolic Animal Adoption work on Guardians of Wildlife?',
    answer:
      'When you adopt an endangered or vulnerable species on the Join Team or Wildlife page, it is saved to your persistent Conservation List (via Local Storage) so you can track species news, sanctuary programs, and volunteer opportunities dedicated to that animal.',
  },
  {
    id: 'faq-4',
    question: 'Where does the wildlife, program, and blog data come from?',
    answer:
      'All species profiles, conservation programs, and blog links are fetched dynamically via our API service layer, which supports direct Sheet2API integration from government spreadsheets as well as structured JSON API endpoints.',
  },
  {
    id: 'faq-5',
    question: 'Can international visitors or students volunteer for conservation initiatives?',
    answer:
      'Yes! On the Join Team registration form, select "International / Non-Indian Volunteer" and provide your Passport or National ID number to apply for awareness, research, and coastal conservation drives.',
  },
];

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  category: 'General Conservation Query',
  subject: '',
  message: '',
};

export default function ContactUsPage() {
  const dispatch = useDispatch();
  const queries = useSelector((state) => state.user.queries);

  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [ticketResult, setTicketResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dispatch(submitContactQuery(formData));
      setTicketResult(result);
      setFormData(INITIAL_CONTACT);
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      {/* Header */}
      <div className="rounded-3xl bg-forest-900 px-6 py-10 sm:px-10 text-white shadow-lg">
        <span className="inline-block rounded-full bg-forest-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-100">
          Citizen Helpdesk &amp; Wildlife Reporting
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Contact Us &amp; Frequently Asked Questions
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-forest-100/90">
          Have a question about government wildlife policies, volunteering, or need to report an
          animal in distress? Reach our official conservation desk below.
        </p>
      </div>

      {/* Contact Info Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-hover rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <FaExclamationCircle className="h-6 w-6 text-amberAlert-600" />
          <h2 className="mt-3 font-display text-base font-bold text-forest-900">
            24/7 Wildlife Emergency Helpline
          </h2>
          <p className="mt-1 text-lg font-extrabold text-amberAlert-600">1800-11-9453</p>
          <p className="mt-1 text-xs text-slate-600">
            Immediate dispatch for injured animals, poaching alerts, or cruelty reports.
          </p>
        </div>

        <div className="card-hover rounded-2xl border border-forest-100 bg-white p-5">
          <FaEnvelope className="h-6 w-6 text-forest-600" />
          <h2 className="mt-3 font-display text-base font-bold text-forest-900">
            Official Conservation Desk
          </h2>
          <p className="mt-1 text-sm font-bold text-forest-800">helpdesk@vanyaraksha.gov.in</p>
          <p className="mt-1 text-xs text-slate-600">
            Response within 24–48 business hours for policy &amp; volunteer inquiries.
          </p>
        </div>

        <div className="card-hover rounded-2xl border border-forest-100 bg-white p-5">
          <FaMapMarkerAlt className="h-6 w-6 text-forest-600" />
          <h2 className="mt-3 font-display text-base font-bold text-forest-900">
            Ministry Headquarters
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Indira Paryavaran Bhawan, Jor Bagh Road, Aliganj, New Delhi — 110003
          </p>
        </div>
      </section>

      {/* Query Form + FAQ Accordion */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-start">
        {/* Contact Form */}
        <div className="rounded-3xl border border-forest-100 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="font-display text-2xl font-extrabold text-forest-900">
            Submit a Query or Wildlife Report
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            All fields marked with * are validated before submission.
          </p>

          {ticketResult && (
            <div
              role="status"
              className="mt-5 rounded-2xl border border-forest-300 bg-forest-50 p-4 text-sm text-forest-900"
            >
              <div className="flex items-start gap-2.5">
                <FaCheckCircle className="mt-0.5 shrink-0 text-forest-600 text-lg" />
                <div>
                  <p className="font-bold">Query Submitted Successfully!</p>
                  <p className="mt-1 text-xs text-forest-800">
                    Reference Ticket ID: <strong>{ticketResult.ticket.ticketId}</strong>. Our
                    conservation desk will respond to {ticketResult.ticket.email}.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="input-field mt-1"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-field mt-1"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700">
                  Phone Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="input-field mt-1"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-category" className="block text-xs font-bold text-slate-700">
                  Query Category *
                </label>
                <select
                  id="contact-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input-field mt-1"
                >
                  <option value="General Conservation Query">General Conservation Query</option>
                  <option value="Anonymous Wildlife Cruelty / Rescue Report">
                    Anonymous Wildlife Cruelty / Rescue Report
                  </option>
                  <option value="Government Program Information">
                    Government Program Information
                  </option>
                  <option value="Volunteering & Aadhaar Verification">
                    Volunteering &amp; Aadhaar Verification
                  </option>
                  <option value="Animal Adoption Inquiry">Animal Adoption Inquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700">
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Brief summary of your query or report"
                className="input-field mt-1"
              />
              {errors.subject && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700">
                Message / Incident Details *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Provide clear details, location landmarks (if reporting an animal in distress), or your question..."
                className="input-field mt-1"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
              <FaPhoneAlt className="text-xs" />
              {submitting ? 'Submitting...' : 'Send Message to Desk'}
            </button>
          </form>

          {queries.length > 0 && (
            <div className="mt-6 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-forest-700">
                Your Recent Tickets ({queries.length})
              </h3>
              <ul className="mt-2 space-y-2">
                {queries.slice(0, 3).map((q) => (
                  <li
                    key={q.ticketId}
                    className="flex items-center justify-between rounded-lg bg-earth-50 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-forest-900 truncate pr-2">
                      {q.subject}
                    </span>
                    <span className="shrink-0 font-mono text-forest-700">{q.ticketId}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600">
            <FaQuestionCircle /> Quick Reference
          </div>
          <h2 className="font-display text-2xl font-extrabold text-forest-900">
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="text-sm text-slate-600">
            Expand any question below for immediate guidance on wildlife reporting, volunteering,
            and portal features.
          </p>
          <Accordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
}
