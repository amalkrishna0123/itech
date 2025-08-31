import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTarget, 
  FiUsers, 
  FiTrendingUp, 
  FiAward,
  FiCheckCircle,
  FiStar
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
      icon: FiTarget,
      title: "Creativity",
      description: "We think outside the box to deliver innovative solutions that set your brand apart."
    },
    {
      icon: FiUsers,
      title: "Trust",
      description: "Building lasting relationships through transparency, reliability, and consistent results."
    },
    {
      icon: FiTrendingUp,
      title: "Performance",
      description: "Data-driven strategies that deliver measurable growth and ROI for your business."
    }
  ];

  const achievements = [
    { number: "150+", label: "Happy Clients" },
    { number: "500+", label: "Projects Completed" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-[#1F3C88]/5 to-[#00B8D9]/5 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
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
              Who We Are
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              A passionate team of digital innovators dedicated to transforming businesses through 
              strategic digital marketing solutions that drive real results.
            </p>
          </motion.div>

          {/* Mission & Vision */}
          <motion.div 
            className="grid md:grid-cols-2 gap-12 mb-20"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div 
              className="glass-effect-strong rounded-3xl p-8 border border-white/20 hover:border-[#00B8D9]/50 transition-all duration-500 group"
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <FiTarget className="text-3xl text-white" />
                </div>
                <h3 className="text-3xl font-bold gradient-text">Our Mission</h3>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                To empower businesses with cutting-edge digital solutions that enhance their online presence, 
                boost engagement, and drive sustainable growth through innovative strategies and data-driven insights.
              </p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-[#00B8D9] text-sm">
                  <FiCheckCircle />
                  <span>Data-Driven Approach</span>
                </div>
                <div className="flex items-center gap-2 text-[#00B8D9] text-sm mt-2">
                  <FiCheckCircle />
                  <span>Innovation Focused</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="glass-effect-strong rounded-3xl p-8 border border-white/20 hover:border-[#FF7043]/50 transition-all duration-500 group"
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <FiStar className="text-3xl text-white" />
                </div>
                <h3 className="text-3xl font-bold gradient-text-coral">Our Vision</h3>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                To be the leading digital marketing partner for businesses worldwide, known for delivering 
                exceptional results, creative solutions, and building lasting partnerships that drive success.
              </p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-[#FF7043] text-sm">
                  <FiCheckCircle />
                  <span>Global Leadership</span>
                </div>
                <div className="flex items-center gap-2 text-[#FF7043] text-sm mt-2">
                  <FiCheckCircle />
                  <span>Creative Excellence</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do and every relationship we build.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="group bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:border-[#00B8D9]/50 transition-all duration-500 hover:scale-105"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="text-3xl" />
                  </div>
                  <h3 className="text-2xl font-bold">{value.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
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
              Our Achievements
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Numbers that speak to our commitment to excellence and client success.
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
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-[#00B8D9]/50 transition-all duration-500">
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-gray-300 font-medium">
                    {achievement.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate professionals dedicated to your digital success.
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
                name: "Sarah Johnson",
                role: "Digital Marketing Director",
                description: "10+ years of experience in digital strategy and brand development."
              },
              {
                name: "Michael Chen",
                role: "Creative Lead",
                description: "Award-winning designer with expertise in visual storytelling."
              },
              {
                name: "Emily Rodriguez",
                role: "Data Analytics Specialist",
                description: "Data-driven insights expert helping businesses make informed decisions."
              }
            ].map((member, index) => (
              <motion.div 
                key={index}
                className="group bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:border-[#FF7043]/50 transition-all duration-500"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <FiUsers className="text-3xl" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">{member.name}</h3>
                <p className="text-[#00B8D9] text-center mb-4 font-medium">{member.role}</p>
                <p className="text-gray-300 text-center leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your business grow and succeed in the digital world.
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

export default About;
