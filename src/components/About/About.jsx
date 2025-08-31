import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTarget, 
  FiUsers, 
  FiTrendingUp, 
  FiAward,
  FiCheckCircle,
  FiStar,
  FiHeart,
  FiZap,
  FiShield,
  FiGlobe,
  FiCode,
  FiPieChart,
  FiVolume2,
  FiCamera
} from 'react-icons/fi';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const values = [
    {
      icon: FiHeart,
      title: "Passion",
      description: "We're genuinely passionate about digital marketing and helping new businesses thrive in the digital space."
    },
    {
      icon: FiZap,
      title: "Innovation",
      description: "Fresh perspectives and modern strategies to help your brand stand out in today's competitive market."
    },
    {
      icon: FiShield,
      title: "Transparency",
      description: "Honest communication about what we can deliver and clear reporting on every campaign we run."
    },
    {
      icon: FiUsers,
      title: "Partnership",
      description: "We believe in growing alongside our clients, celebrating wins together and learning from challenges."
    }
  ];

  const services = [
    {
      icon: FiGlobe,
      title: "Social Media Management",
      description: "Building authentic brand presence across platforms with engaging content and community growth."
    },
    {
      icon: FiCode,
      title: "Website Development",
      description: "Creating responsive, SEO-friendly websites that convert visitors into customers."
    },
    {
      icon: FiPieChart,
      title: "Digital Analytics",
      description: "Setting up tracking systems to measure success and optimize campaigns for better ROI."
    },
    {
      icon: FiVolume2,
      title: "Content Marketing",
      description: "Crafting compelling stories and valuable content that resonates with your target audience."
    },
    {
      icon: FiCamera,
      title: "Brand Design",
      description: "Developing cohesive visual identities that reflect your brand's personality and values."
    },
    {
      icon: FiTrendingUp,
      title: "Growth Strategy",
      description: "Data-driven approaches to scale your business and reach new markets effectively."
    }
  ];

  const achievements = [
    { number: "2024", label: "Founded" },
    { number: "15+", label: "Active Clients" },
    { number: "50+", label: "Projects Delivered" },
    { number: "100%", label: "Client Retention" }
  ];

  const journey = [
    {
      year: "Early 2024",
      title: "The Beginning",
      description: "Started with a vision to help small businesses succeed online with personalized, affordable digital marketing solutions."
    },
    {
      year: "Mid 2024",
      title: "First Clients",
      description: "Partnered with local businesses to build their online presence, learning and adapting our approach with each project."
    },
    {
      year: "Late 2024",
      title: "Growing Team",
      description: "Expanded our capabilities by bringing together talented individuals passionate about digital marketing and client success."
    },
    {
      year: "2025",
      title: "Looking Forward",
      description: "Continuing to innovate and grow, with plans to serve more businesses and expand our service offerings."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCF8DD] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-[#1F3C88]/5 to-[#00B8D9]/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Hero Section */}
      <section className="pt-32 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              About Our Journey
            </h1>
            <p className="text-xl md:text-2xl text-[#2c2c2c] max-w-4xl mx-auto leading-relaxed">
              We are a passionate agency driven to help businesses build their online presence and achieve meaningful growth
            </p>
          </motion.div>

          {/* Story Section */}
          <motion.div 
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 mb-20 hover:border-[#00B8D9]/30 transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-2xl">
                <FiStar className="text-3xl text-white" />
              </div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Our Story</h3>
            </div>
            <p className="text-lg text-[#2c2c2c] leading-relaxed mb-6">
              Itech Digi Services is a global digital marketing agency with over 15 years of proven experience in delivering innovative, data-driven, and results-oriented marketing solutions. Since our inception, we've partnered with businesses of all sizes across the world — helping them grow their online presence, connect with their target audience, and achieve measurable success.
            </p>
            <p className="text-lg text-[#2c2c2c] leading-relaxed">
              With a team of passionate digital experts, we blend creativity, strategy, and the latest technology to craft impactful campaigns tailored to each client’s unique needs. From brand awareness to lead generation, we are committed to driving real business results in every project we take on.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              The principles that guide our work and shape every client relationship we build.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="group bg-white/20 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 hover:scale-105"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 bg-gradient-to-br from-[#00B8D9] to-[#FF7043] rounded-2xl group-hover:scale-110 transition-transform duration-300 mb-4">
                    <value.icon className="text-3xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#242424] mb-4">{value.title}</h3>
                  <p className="text-[#2c2c2c] leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services We Offer */}
      <section className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              What We Do
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              Comprehensive digital marketing services tailored for growing businesses.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-[#FF7043]/50 transition-all duration-500 hover:scale-105"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-[#1F3C88] to-[#FF7043] rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#242424] mt-2">{service.title}</h3>
                </div>
                <p className="text-[#2c2c2c] leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              From startup to trusted partner - here's how we've grown alongside our clients.
            </p>
          </motion.div>

          <motion.div 
            className="space-y-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {journey.map((milestone, index) => (
              <motion.div 
                key={index}
                className="flex flex-col md:flex-row items-start gap-8 group"
                variants={fadeInUp}
              >
                <div className="flex-shrink-0">
                  <div className="w-32 h-20 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="text-white font-bold text-sm text-center">{milestone.year}</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-[#00B8D9]/50 transition-all duration-500 flex-1">
                  <h3 className="text-2xl font-bold text-[#242424] mb-4">{milestone.title}</h3>
                  <p className="text-[#2c2c2c] leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Current Stats */}
      <section className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Where We Stand Today
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              Honest numbers that reflect our current growth and commitment to quality over quantity.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div 
                key={index}
                className="text-center group"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white/15 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-[#00B8D9]/50 transition-all duration-500">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-[#2c2c2c] font-medium">
                    {achievement.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Why Partner With Us?
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              What makes us different in the digital marketing landscape.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-xl flex-shrink-0">
                  <FiCheckCircle className="text-xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#242424] mb-2">Personalized Approach</h4>
                  <p className="text-[#2c2c2c]">As a smaller agency, we give each client dedicated attention and custom strategies.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-r from-[#1F3C88] to-[#FF7043] rounded-xl flex-shrink-0">
                  <FiCheckCircle className="text-xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#242424] mb-2">Competitive Pricing</h4>
                  <p className="text-[#2c2c2c]">Quality services at startup-friendly rates without compromising on results.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-r from-[#FF7043] to-[#00B8D9] rounded-xl flex-shrink-0">
                  <FiCheckCircle className="text-xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#242424] mb-2">Agile & Responsive</h4>
                  <p className="text-[#2c2c2c]">Quick to adapt strategies based on market changes and campaign performance.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-r from-[#1F3C88] to-[#00B8D9] rounded-xl flex-shrink-0">
                  <FiCheckCircle className="text-xl text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#242424] mb-2">Modern Tools & Techniques</h4>
                  <p className="text-[#2c2c2c]">Latest digital marketing tools and AI-powered analytics for optimal results.</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <h4 className="text-3xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent mb-6">
                Our Commitment
              </h4>
              <p className="text-[#2c2c2c] leading-relaxed mb-6">
                "We're building this agency on the foundation of trust and results. Every client partnership 
                is an opportunity for us to prove our value and grow together."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-full flex items-center justify-center">
                  <FiHeart className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-[#242424] font-semibold">Founded on Passion</p>
                  <p className="text-[#2c2c2c] text-sm">Built by marketers, for businesses</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Enhanced */}
      <section className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 mb-20"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 group"
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <FiTarget className="text-3xl text-white" />
                </div>
                <h3 className="text-4xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Our Mission</h3>
              </div>
              <p className="text-lg text-[#2c2c2c] leading-relaxed mb-6">
                To democratize digital marketing by making professional-grade strategies accessible to 
                businesses of all sizes. We believe every business deserves the opportunity to succeed online.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#00B8D9]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Affordable Excellence</span>
                </div>
                <div className="flex items-center gap-3 text-[#00B8D9]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Transparent Communication</span>
                </div>
                <div className="flex items-center gap-3 text-[#00B8D9]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Measurable Results</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:border-[#FF7043]/50 transition-all duration-500 group"
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <FiStar className="text-3xl text-white" />
                </div>
                <h3 className="text-4xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">Our Vision</h3>
              </div>
              <p className="text-lg text-[#2c2c2c] leading-relaxed mb-6">
                To become the go-to digital marketing partner for emerging businesses, known for our 
                genuine care, innovative solutions, and proven track record of helping clients achieve their goals.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#FF7043]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Client Success First</span>
                </div>
                <div className="flex items-center gap-3 text-[#FF7043]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Continuous Innovation</span>
                </div>
                <div className="flex items-center gap-3 text-[#FF7043]">
                  <FiCheckCircle className="flex-shrink-0" />
                  <span className="text-[#2c2c2c]">Long-term Partnerships</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              What Sets Us Apart
            </h2>
          </motion.div>

          <motion.div 
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 hover:border-[#00B8D9]/30 transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-[#242424] mb-6">
                  Fresh Energy, Proven Strategies
                </h3>
                <p className="text-lg text-[#2c2c2c] leading-relaxed mb-6">
                  While we're a new agency, our team members bring experience from previous roles in marketing, 
                  design, and business development. We combine this experience with fresh energy and modern 
                  approaches to digital marketing.
                </p>
                <p className="text-lg text-[#2c2c2c] leading-relaxed">
                  We're not trying to be everything to everyone. Instead, we focus on what we do best: 
                  helping small to medium businesses build authentic online presences that drive real business growth.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl font-bold text-[#242424] mb-3">💡 Fresh Perspective</h4>
                  <p className="text-[#2c2c2c]">New agency energy with innovative approaches to digital challenges.</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl font-bold text-[#242424] mb-3">🎯 Focused Expertise</h4>
                  <p className="text-[#2c2c2c]">Specialized in helping growing businesses establish strong digital foundations.</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl font-bold text-[#242424] mb-3">🤝 Personal Touch</h4>
                  <p className="text-[#2c2c2c]">Direct communication with decision-makers, not account managers.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Our Approach
            </h2>
            <p className="text-xl text-[#2c2c2c] max-w-3xl mx-auto">
              How we work with clients to achieve sustainable digital growth.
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
                step: "01",
                title: "Discovery & Strategy",
                description: "We start by understanding your business, goals, and target audience to create a tailored digital marketing strategy.",
                icon: FiTarget
              },
              {
                step: "02", 
                title: "Implementation & Testing",
                description: "Launch campaigns with careful monitoring and A/B testing to optimize performance from day one.",
                icon: FiZap
              },
              {
                step: "03",
                title: "Analysis & Growth",
                description: "Regular reporting and strategy refinement based on real data to ensure continuous improvement.",
                icon: FiTrendingUp
              }
            ].map((approach, index) => (
              <motion.div 
                key={index}
                className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 text-center"
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="relative mb-8">
                  <div className="text-6xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent opacity-20 absolute -top-4 left-1/2 transform -translate-x-1/2">
                    {approach.step}
                  </div>
                  <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-2xl mx-auto w-fit group-hover:scale-110 transition-transform duration-300 relative z-10">
                    <approach.icon className="text-3xl text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#242424] mb-4">{approach.title}</h3>
                <p className="text-[#2c2c2c] leading-relaxed">{approach.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-8">
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="text-2xl text-[#FF7043] fill-current" />
                ))}
              </div>
            </div>
            <blockquote className="text-2xl md:text-3xl text-[#2c2c2c] font-medium leading-relaxed mb-8 italic">
              "Working with this team has been refreshing. They're honest about what they can deliver 
              and have consistently exceeded our expectations. Their fresh approach to our social media 
              strategy increased our engagement by 200% in just three months."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-full flex items-center justify-center">
                <FiUsers className="text-white text-xl" />
              </div>
              <div className="text-left">
                <p className="text-[#242424] font-semibold">Local Restaurant Owner</p>
                <p className="text-[#2c2c2c] text-sm">Early Client Partner</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Start Your Digital Journey
            </h2>
            <p className="text-xl text-[#2c2c2c] mb-8 max-w-2xl mx-auto">
              Ready to grow your business with authentic, results-driven digital marketing? 
              Let's have a conversation about your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button 
                className="bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg min-w-[200px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Free Consultation
              </motion.button>
              <motion.button 
                className="border-2 border-[#00B8D9] text-[#00B8D9] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#00B8D9] hover:text-white transition-all duration-300 min-w-[200px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Our Work
              </motion.button>
            </div>
            <p className="text-[#2c2c2c] mt-6 text-sm">
              No pressure, no long contracts. Let's discuss how we can help your business grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-[#242424] mb-6">Let's Connect</h3>
            <p className="text-lg text-[#2c2c2c] mb-8">
              We're always excited to meet new businesses and discuss how digital marketing can help you grow.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-[#2c2c2c]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-lg">
                  <FiGlobe className="text-white" />
                </div>
                <span>hello@yourdigitalagency.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-[#1F3C88] to-[#FF7043] rounded-lg">
                  <FiUsers className="text-white" />
                </div>
                <span>Ready to chat about your goals</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default About;