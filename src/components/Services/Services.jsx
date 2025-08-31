import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiInstagram,
  FiTrendingUp,
  FiEdit3,
  FiUsers,
  FiBarChart,
  FiArrowRight,
  FiCheckCircle,
  FiStar,
  FiZap
} from 'react-icons/fi';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      id: 1,
      icon: FiInstagram,
      title: "Social Media Marketing",
      description: "Strategic social media management across all platforms to boost engagement and brand awareness.",
      features: [
        "Content Strategy & Planning",
        "Community Management",
        "Paid Social Advertising",
        "Performance Analytics"
      ],
      color: "from-[#00B8D9] to-[#1F3C88]",
      accentColor: "#00B8D9"
    },
    {
      id: 2,
      icon: FiTrendingUp,
      title: "Ad Boosting & Paid Campaigns",
      description: "Data-driven paid advertising campaigns that maximize ROI and drive conversions.",
      features: [
        "Google Ads Management",
        "Facebook & Instagram Ads",
        "Retargeting Campaigns",
        "Conversion Optimization"
      ],
      color: "from-[#FF7043] to-[#6A1B9A]",
      accentColor: "#FF7043"
    },
    {
      id: 3,
      icon: FiEdit3,
      title: "Content Creation",
      description: "Engaging, high-quality content that tells your brand story and connects with your audience.",
      features: [
        "Blog Writing & SEO",
        "Video Production",
        "Graphic Design",
        "Email Marketing"
      ],
      color: "from-[#1F3C88] to-[#00B8D9]",
      accentColor: "#1F3C88"
    },
    {
      id: 4,
      icon: FiUsers,
      title: "Influencer Marketing",
      description: "Strategic partnerships with influencers to amplify your brand reach and credibility.",
      features: [
        "Influencer Discovery",
        "Campaign Management",
        "Content Collaboration",
        "ROI Tracking"
      ],
      color: "from-[#6A1B9A] to-[#FF7043]",
      accentColor: "#6A1B9A"
    },
    {
      id: 5,
      icon: FiBarChart,
      title: "Analytics & Reporting",
      description: "Comprehensive data analysis and insights to optimize your digital marketing performance.",
      features: [
        "Performance Tracking",
        "Custom Dashboards",
        "ROI Analysis",
        "Strategy Recommendations"
      ],
      color: "from-[#00B8D9] to-[#FF7043]",
      accentColor: "#00B8D9"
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
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-[#1F3C88]/5 to-[#00B8D9]/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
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
            <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text-animated">
              Our Digital Solutions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Comprehensive digital marketing services designed to fuel your brand's growth and
              maximize your online presence.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="group relative glass-effect-strong rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden card-hover"
                variants={fadeInUp}
                onHoverStart={() => setHoveredService(service.id)}
                onHoverEnd={() => setHoveredService(null)}
                whileHover={{ y: -15, scale: 1.03, rotateY: 2 }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500`}></div>

                {/* Icon */}
                <div className="relative z-10 mb-6">
                  <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <service.icon className="text-4xl text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-[#00B8D9] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <FiCheckCircle className="text-[#00B8D9] flex-shrink-0 text-sm" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className="w-full bg-white/10 backdrop-blur-lg text-white py-3 px-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[#00B8D9]/50 btn-glow"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Learn More</span>
                    <FiArrowRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </motion.button>
                </div>

                {/* Enhanced Hover Effect */}
                {hoveredService === service.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-[#00B8D9] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-[#FF7043] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text-coral">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We combine creativity, data, and strategy to deliver results that matter.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                icon: FiZap,
                title: "Fast Results",
                description: "See measurable improvements in your digital presence within weeks, not months."
              },
              {
                icon: FiStar,
                title: "Proven Strategies",
                description: "Data-backed approaches that have helped hundreds of businesses grow successfully."
              },
              {
                icon: FiTrendingUp,
                title: "Scalable Growth",
                description: "Solutions that grow with your business, from startup to enterprise level."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-[#00B8D9]/50 transition-all duration-500">
                  <div className="w-20 h-20 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="text-3xl" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Our Process
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A systematic approach to delivering exceptional results for your business.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { step: "01", title: "Discovery", description: "We analyze your business, goals, and target audience." },
              { step: "02", title: "Strategy", description: "Develop a customized digital marketing strategy." },
              { step: "03", title: "Execution", description: "Implement campaigns with continuous optimization." },
              { step: "04", title: "Results", description: "Monitor performance and deliver measurable growth." }
            ].map((process, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-[#FF7043]/50 transition-all duration-500">
                  <div className="text-4xl font-bold gradient-text-coral mb-4">{process.step}</div>
                  <h3 className="text-xl font-bold mb-4">{process.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{process.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Let's Boost Your Brand
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Ready to take your digital presence to the next level? Let's discuss how we can help you achieve your goals.
            </p>
            <motion.button
              className="bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-[#FF7043] hover:to-[#6A1B9A] transition-all duration-500 hover:scale-105 shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
