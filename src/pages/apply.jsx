import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  FileText,
  GraduationCap,
  Building2,
  ShieldCheck,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  city: "",
  previousInstitution: "",
  qualificationScore: "",
  preferredProgram: "BCA",
  entranceScore: "",
  address: "",
  guardianName: "",
  guardianPhone: "",
  motivation: "",
  terms: false,
};

const fieldClass =
  "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const reviewPoints = [
  "Complete and accurate personal information",
  "Valid previous academic qualifications and scores",
  "Clear motivation and career goals",
];

const checklist = [
  "Valid email address and mobile number",
  "Previous academic marksheet/CGPA",
  "Entrance exam score (if applicable)",
  "Complete address details",
];

const programs = [
  { name: "BCA - Bachelor of Computer Applications", value: "BCA" },
  { name: "B.Com - Bachelor of Commerce", value: "BCOM" },
  { name: "M.Com - Master of Commerce", value: "MCOM" },
  { name: "MBA - Master of Business Administration", value: "MBA" },
];

function Apply() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.terms) {
      alert("Please confirm the declaration before submitting.");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      alert("✅ Admission application submitted successfully!\n\nWe'll review your application and contact you within 3-5 business days.\n\nThank you for choosing SOCMACS!");
      setFormData(initialFormData);
      setSubmitted(false);
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50 pt-24 pb-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full opacity-10 blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-200 rounded-full opacity-10 blur-3xl -ml-48 -mb-48" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700 mb-6"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4"
            >
              <Sparkles size={16} className="text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">Join SOCMACS Today</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2"
            >
              Admission <span className="text-blue-600">Application</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-600 text-lg mt-4 max-w-2xl"
            >
              Take the first step towards your future. Submit your application and join one of India's premier educational institutions.
            </motion.p>
          </div>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-4xl border border-white/70 bg-white/90 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur"
        >
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            {/* Main Form */}
            <div className="px-6 py-8 sm:px-10 sm:py-10">
              {submitted ? (
                <motion.div
                  className="flex h-96 items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                    >
                      <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Application Submitted!
                    </h2>
                    <p className="text-gray-600">
                      Thank you for applying to SOCMACS.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Details Section */}
                  <section className="rounded-3xl border border-slate-200 bg-linear-to-br from-blue-50 to-slate-50 p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
                        <BadgeCheck size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Personal Details
                        </h2>
                        <p className="text-sm text-slate-600">
                          Your basic information and contact details.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <label className="text-sm font-medium text-slate-700">
                        Full Name *
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g., Rajesh Kumar"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Email Address *
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Mobile Number *
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9876543210"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Date of Birth *
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700 md:col-span-2">
                        Full Address *
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Street address, City, State, Pincode"
                          rows="3"
                          className={`${fieldClass} resize-none`}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700 md:col-span-2">
                        City of Residence *
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g., Pune, Maharashtra"
                          className={fieldClass}
                          required
                        />
                      </label>
                    </div>
                  </section>

                  {/* Guardian Details Section */}
                  <section className="rounded-3xl border border-slate-200 bg-linear-to-br from-green-50 to-slate-50 p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-600 text-white">
                        <BadgeCheck size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Guardian Information
                        </h2>
                        <p className="text-sm text-slate-600">
                          Parent or legal guardian details.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <label className="text-sm font-medium text-slate-700">
                        Guardian Name *
                        <input
                          type="text"
                          name="guardianName"
                          value={formData.guardianName}
                          onChange={handleChange}
                          placeholder="Father/Mother/Guardian name"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Guardian Contact *
                        <input
                          type="tel"
                          name="guardianPhone"
                          value={formData.guardianPhone}
                          onChange={handleChange}
                          placeholder="+91 9876543210"
                          className={fieldClass}
                          required
                        />
                      </label>
                    </div>
                  </section>

                  {/* Academic Details Section */}
                  <section className="rounded-3xl border border-slate-200 bg-linear-to-br from-purple-50 to-slate-50 p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-600 text-white">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Academic Background
                        </h2>
                        <p className="text-sm text-slate-600">
                          Your educational qualifications and achievements.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <label className="text-sm font-medium text-slate-700 md:col-span-2">
                        Previous Institution *
                        <input
                          type="text"
                          name="previousInstitution"
                          value={formData.previousInstitution}
                          onChange={handleChange}
                          placeholder="Name of school/college"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Previous Qualification Score *
                        <input
                          type="text"
                          name="qualificationScore"
                          value={formData.qualificationScore}
                          onChange={handleChange}
                          placeholder="e.g., 85% or 8.5 CGPA"
                          className={fieldClass}
                          required
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700">
                        Entrance Exam Score (if any)
                        <input
                          type="text"
                          name="entranceScore"
                          value={formData.entranceScore}
                          onChange={handleChange}
                          placeholder="e.g., CAT/MAT Score"
                          className={fieldClass}
                        />
                      </label>

                      <label className="text-sm font-medium text-slate-700 md:col-span-2">
                        Preferred Program *
                        <select
                          name="preferredProgram"
                          value={formData.preferredProgram}
                          onChange={handleChange}
                          className={fieldClass}
                          required
                        >
                          {programs.map((prog) => (
                            <option key={prog.value} value={prog.value}>
                              {prog.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </section>

                  {/* Motivation Section */}
                  <section className="rounded-3xl border border-slate-200 bg-linear-to-br from-orange-50 to-slate-50 p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-600 text-white">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">
                          Why Join SOCMACS?
                        </h2>
                        <p className="text-sm text-slate-600">
                          Tell us about your motivation and goals.
                        </p>
                      </div>
                    </div>

                    <label className="text-sm font-medium text-slate-700">
                      Tell us your motivation and career goals *
                      <textarea
                        name="motivation"
                        value={formData.motivation}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Share why you want to study at SOCMACS, your career aspirations, and how this program will help you achieve your goals..."
                        className={`${fieldClass} resize-none`}
                        required
                      />
                    </label>
                  </section>

                  {/* Declaration Section */}
                  <section className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6">
                    <label className="flex items-start gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        name="terms"
                        checked={formData.terms}
                        onChange={handleChange}
                        className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        required
                      />
                      <span>
                        I confirm that all the information provided in this application form is true, accurate, and complete to the best of my knowledge. I understand that providing false information may lead to rejection of my application or cancellation of my admission. *
                      </span>
                    </label>
                  </section>

                  {/* Submit Button */}
                  <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-600">
                      Review window: 3 to 5 business days
                    </p>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-blue-800 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:shadow-xl hover:shadow-blue-600/50"
                    >
                      Submit Application
                    </motion.button>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="bg-linear-to-b from-blue-900 via-blue-800 to-blue-600 px-6 py-8 text-white sm:px-8 sm:py-10">
              {/* Application Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-[28px] border border-white/15 bg-white/10 p-6 backdrop-blur mb-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-100">
                      Application Portal
                    </p>
                    <h2 className="mt-1 text-xl font-semibold">
                      Join SOCMACS
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-blue-50/90">
                  <p>
                    Complete this form to apply for admission to our premier programs.
                  </p>
                  <p>
                    Providing complete information in all sections will help us evaluate your profile faster and contact you promptly.
                  </p>
                </div>
              </motion.div>

              {/* What We Look For */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-[28px] border border-white/15 bg-slate-950/25 p-6 backdrop-blur mb-6"
              >
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <ShieldCheck size={18} />
                  What We Look For
                </h3>
                <div className="mt-4 space-y-3">
                  {reviewPoints.map((point) => (
                    <div
                      key={point}
                      className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-blue-50"
                    >
                      ✓ {point}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Checklist */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-[28px] border border-white/15 bg-slate-950/25 p-6 backdrop-blur"
              >
                <h3 className="text-lg font-semibold mb-4">Before You Submit</h3>
                <div className="space-y-3">
                  {checklist.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-blue-50">
                      <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-cyan-300 shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </aside>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Apply;
