import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiMessageSquare,
  FiUser,
  FiHome
} from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessName: '',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: FiMail,
      title: "Email Us",
      details: "info@itechdigiservices.com",
      description: "Send us an email anytime"
    },
    {
      icon: FiPhone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 9am to 6pm"
    },
    {
      icon: FiMapPin,
      title: "Visit Us",
      details: "123 Tech Street, Digital City",
      description: "DC 12345, United States"
    },
    {
      icon: FiClock,
      title: "Business Hours",
      details: "Monday - Friday",
      description: "9:00 AM - 6:00 PM EST"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF8DD] text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-[#1F3C88]/5 to-[#00B8D9]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Let's Connect and Grow Together
            </h1>
            <p className="text-xl md:text-xl text-[#2c2c2c] max-w-4xl mx-auto leading-relaxed">
              Ready to take your digital presence to the next level? Get in touch with us today
              and let's discuss how we can help your business thrive online.
            </p>
          </motion.div>

          {/* Contact Info Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="group bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 text-center hover:shadow-xl hover:shadow-[#00B8D9]/20"
                variants={fadeInUp}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#00B8D9] to-[#1F3C88] rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <info.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl text-[#2c2c2c] font-bold mb-3 group-hover:text-[#00B8D9] transition-colors duration-300">{info.title}</h3>
                <p className="text-[#00B8D9] font-medium mb-2">{info.details}</p>
                <p className="text-gray-600 text-sm">{info.description}</p>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-[#00B8D9] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-[#FF7043] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-white/20 relative overflow-hidden shadow-xl"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B8D9]/5 to-[#1F3C88]/5 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl shadow-lg">
                    <FiMessageSquare className="text-3xl text-white" />
                  </div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Send Us a Message</h2>
                </div>

                {isSubmitted ? (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <FiCheckCircle className="text-3xl text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-green-600">Message Sent Successfully!</h3>
                    <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Full Name *</label>
                        <div className="relative group">
                          <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#00B8D9] transition-colors duration-300" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-[#00B8D9] focus:outline-none transition-all duration-300 focus:bg-white/90 focus:shadow-lg"
                            placeholder="Your full name"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Email Address *</label>
                        <div className="relative group">
                          <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#00B8D9] transition-colors duration-300" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-[#00B8D9] focus:outline-none transition-all duration-300 focus:bg-white/90 focus:shadow-lg"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Phone Number</label>
                        <div className="relative group">
                          <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#00B8D9] transition-colors duration-300" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-[#00B8D9] focus:outline-none transition-all duration-300 focus:bg-white/90 focus:shadow-lg"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Business/Brand Name</label>
                        <div className="relative group">
                          <FiHome className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#00B8D9] transition-colors duration-300" />
                          <input
                            type="text"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-[#00B8D9] focus:outline-none transition-all duration-300 focus:bg-white/90 focus:shadow-lg"
                            placeholder="Your company name"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white/70 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:border-[#00B8D9] focus:outline-none transition-all duration-300 resize-none focus:bg-white/90 focus:shadow-lg"
                        placeholder="Tell us about your project, goals, and how we can help..."
                      />
                    </div>

                    <motion.button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleSubmit}
                      className="w-full bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white py-4 px-8 rounded-xl font-semibold hover:from-[#FF7043] hover:to-[#6A1B9A] transition-all duration-500 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-[#00B8D9]/30"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <FiSend />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:border-[#FF7043]/50 transition-all duration-500 group shadow-xl">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] bg-clip-text text-transparent">Why Choose Us?</h3>
                <div className="space-y-4">
                  {[
                    "Free consultation and strategy session",
                    "Customized solutions for your business",
                    "Transparent pricing with no hidden fees",
                    "Ongoing support and optimization",
                    "Proven track record of success"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                      <FiCheckCircle className="text-[#00B8D9] flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 group shadow-xl">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Response Time</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-300">
                    <span className="text-gray-700">Initial Response</span>
                    <span className="text-[#00B8D9] font-semibold">Within 24 hours</span>
                  </div>
                  <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-300 delay-100">
                    <span className="text-gray-700">Project Quote</span>
                    <span className="text-[#00B8D9] font-semibold">Within 48 hours</span>
                  </div>
                  <div className="flex justify-between items-center group-hover:translate-x-2 transition-transform duration-300 delay-200">
                    <span className="text-gray-700">Project Start</span>
                    <span className="text-[#00B8D9] font-semibold">Within 1 week</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FCF8DD]">
        <div className="max-w-7xl mx-auto mb-20">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Find Us</h2>
            <p className="text-xl text-[#2c2c2c]">Visit our office or connect with us online</p>
          </motion.div>

          <motion.div
            className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center relative overflow-hidden group shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00B8D9]/10 to-[#1F3C88]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-full h-64 bg-gradient-to-br from-[#1F3C88] to-[#00B8D9] rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-lg">
                <div className="text-center">
                  <FiMapPin className="text-6xl mx-auto mb-4 text-white/50 group-hover:text-white/70 transition-colors duration-300" />
                  <p className="text-white/70 text-lg group-hover:text-white/90 transition-colors duration-300">Interactive Map Coming Soon</p>
                  <p className="text-white/50 group-hover:text-white/70 transition-colors duration-300">123 Tech Street, Digital City, DC 12345</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;