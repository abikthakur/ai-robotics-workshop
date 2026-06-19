import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { submitEnquiry } from '../services/api';
import { FiCheckCircle, FiUser, FiMail, FiPhone, FiAlertCircle } from 'react-icons/fi';

const Registration = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submittedData, setSubmittedData] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  // Validate form fields
  const validateField = (name, value) => {
    let error = '';
    if (!value || value.trim() === '') {
      error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = 'Please enter a valid email address';
      }
    } else if (name === 'phone') {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(value)) {
        error = 'Please enter a valid 10-digit mobile number';
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (touched[id]) {
      setErrors((prev) => ({ ...prev, [id]: validateField(id, value) }));
    }
  };

  const handleBlur = (e) => {
    const { id, value } = e.target;
    setTouched((prev) => ({ ...prev, [id]: true }));
    setErrors((prev) => ({ ...prev, [id]: validateField(id, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Run validation across all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ name: true, email: true, phone: true });
      return;
    }

    setLoading(true);
    try {
      const response = await submitEnquiry(formData);
      if (response.success) {
        setSubmittedData(formData);
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '' });
        setErrors({});
        setTouched({});
      } else {
        setApiError(response.message || 'Registration failed.');
      }
    } catch (error) {
      setApiError(error.message || 'Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-20 bg-dark-900/30 relative">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-purple/5 blur-[100px] pointer-events-none" />

      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-white mb-3">
                  Secure Your Slot
                </h2>
                <p className="text-dark-300 text-sm">
                  Fill in the registration form below. Our counselors will reach out to you within 24 hours to coordinate batch timings.
                </p>
              </div>

              <Card glowColor="purple" hoverEffect={false} className="p-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {apiError && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-3">
                      <FiAlertCircle className="text-lg flex-shrink-0" />
                      <span>{apiError}</span>
                    </div>
                  )}

                  <Input
                    label="Parent / Student Name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.name && errors.name}
                    placeholder="Enter full name"
                    required
                  />

                  <Input
                    label="Email Address"
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && errors.email}
                    placeholder="example@mail.com"
                    required
                  />

                  <Input
                    label="Phone Number"
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.phone && errors.phone}
                    placeholder="10-digit mobile number"
                    required
                  />

                  <Button
                    type="submit"
                    variant="secondary"
                    loading={loading}
                    className="w-full py-4 mt-2"
                  >
                    Submit Enquiry
                  </Button>
                </form>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="text-center"
            >
              <Card glowColor="teal" hoverEffect={false} className="p-10 flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-brand-teal/10 border border-brand-teal/30 flex items-center justify-center text-5xl text-brand-teal animate-bounce">
                  <FiCheckCircle />
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-3xl font-extrabold text-white">
                    Registration Submitted!
                  </h2>
                  <p className="text-dark-300 text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you for showing interest in RoboCamp. We have received your enquiry and sent details to <span className="text-brand-teal font-semibold">{submittedData?.email}</span>.
                  </p>
                </div>

                <div className="w-full border-t border-white/5 pt-6 flex flex-col gap-3 text-left">
                  <div className="flex items-center gap-3 text-sm text-dark-300">
                    <FiUser className="text-brand-purple" />
                    <span>Name: <strong className="text-white">{submittedData?.name}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-dark-300">
                    <FiMail className="text-brand-teal" />
                    <span>Email: <strong className="text-white">{submittedData?.email}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-dark-300">
                    <FiPhone className="text-brand-orange" />
                    <span>Phone: <strong className="text-white">{submittedData?.phone}</strong></span>
                  </div>
                </div>

                <Button
                  onClick={() => setSuccess(false)}
                  variant="outline"
                  className="w-full mt-4"
                >
                  Submit Another Enquiry
                </Button>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Registration;
