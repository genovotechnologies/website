import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Briefcase, Check, Send } from 'lucide-react';
import { JOB_LISTINGS } from '../constants';
import NotFound from './NotFound';
import { submitForm, FORM_ERROR_MESSAGE } from '../forms';

const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const job = JOB_LISTINGS.find((j) => j.id === id);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    message: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (job) {
      document.title = `${job.title} - Careers | Genovo Technologies`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', job.description);
    }
  }, [id, job]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await submitForm({
        job_title: job?.title,
        name: formData.name,
        email: formData.email,
        linkedin_portfolio: formData.linkedin,
        message: formData.message,
        from_name: 'Genovo Job Application',
        subject: `Job Application: ${job?.title} - ${formData.name}`,
      });
      setFormSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!job) {
    return <NotFound />;
  }

  return (
    <div className="bg-white text-zinc-900 min-h-screen pt-14 md:pt-20 pb-24">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="mb-8">
          <Link
            to="/careers"
            className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-zinc-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to Careers
          </Link>
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-zinc-900">{job.title}</h1>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-600">
          <span className="flex items-center gap-2">
            <Briefcase size={14} />
            {job.department}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} />
            {job.location}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={14} />
            {job.type}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Details */}
          <div className="space-y-8">
            <div className="rounded-3xl bg-zinc-50 p-6">
              <p className="text-zinc-600 font-body text-base leading-relaxed">{job.description}</p>
            </div>

            <div className="rounded-3xl bg-zinc-50 p-6">
              <h2 className="text-2xl font-bold text-zinc-900 mb-6">Requirements</h2>
              <ul className="space-y-4">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-600 text-sm">
                    <div className="w-5 h-5 rounded-full bg-[#00C853]/20 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 border border-[#00C853]/30">
                      <Check size={12} />
                    </div>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-zinc-50 p-6">
              <h2 className="text-xl font-semibold text-zinc-900 mb-4">What We Offer</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-zinc-600">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-700" /> Competitive compensation
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-700" /> Fully remote work
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-700" /> Flexible hours
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-700" /> Learning budget
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl bg-zinc-50 p-6 sticky top-28">
              {formSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
                    <Check size={24} />
                  </div>
                  <h2 className="text-xl font-semibold text-zinc-900 mb-2">Application Sent!</h2>
                  <p className="text-zinc-600 text-xs mb-6 font-body">
                    Thank you for your interest. We'll review your application and get back to you soon.
                  </p>
                  <Link to="/careers" className="text-blue-700 font-semibold text-xs hover:underline">
                    View More Openings
                  </Link>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-semibold text-zinc-900 mb-6">Apply Now</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-base text-zinc-900 placeholder-zinc-500 focus:border-blue-600"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-base text-zinc-900 placeholder-zinc-500 focus:border-blue-600"
                        placeholder="you@email.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="linkedin"
                        className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5"
                      >
                        LinkedIn / Portfolio
                      </label>
                      <input
                        type="url"
                        id="linkedin"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-base text-zinc-900 placeholder-zinc-500 focus:border-blue-600"
                        placeholder="https://example.com/portfolio"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5"
                      >
                        Why Genovo? *
                      </label>
                      <textarea
                        required
                        rows={3}
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 text-base text-zinc-900 placeholder-zinc-500 focus:border-blue-600 resize-none"
                        placeholder="Tell us about your background..."
                      />
                    </div>
                    {submitError && (
                      <p role="alert" className="text-xs text-red-700">
                        {FORM_ERROR_MESSAGE}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn primary w-full disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        'Submitting...'
                      ) : (
                        <>
                          Submit Application <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
