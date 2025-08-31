import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiCheckCircle, FiStar, FiTrendingUp, FiUsers, FiZap, FiEdit3, FiBarChart } from 'react-icons/fi';

const DigitalMarketingPage = () => {
  const [activeVideo, setActiveVideo] = useState(0);
  
  const videos = [
    {
      title: "Social Media Strategy",
      description: "Comprehensive social media management and engagement strategies",
      icon: FiUsers
    },
    {
      title: "Content Marketing",
      description: "Engaging content creation that tells your brand story",
      icon: FiEdit3
    },
    {
      title: "SEO Optimization",
      description: "Search engine optimization to improve your online visibility",
      icon: FiZap
    },
    {
      title: "Data Analytics",
      description: "Data-driven insights to optimize your marketing performance",
      icon: FiBarChart
    }
  ];

  const stats = [
    { number: "150+", label: "Happy Clients" },
    { number: "500+", label: "Projects Completed" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" }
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
    <div className="min-h-screen px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 gradient-text">
            Why Choose Itech DigiServices
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Our mission is to drive progress and enhance the lives of our customers by delivering superior
            digital marketing solutions that exceed expectations and deliver measurable results.
          </p>
        </motion.div>
        
        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 lg:mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center transform transition-all duration-300 hover:scale-105 hover:border-[#00B8D9]/50"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-lg font-medium text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Video Section */}
        <motion.div 
          className="flex flex-wrap gap-6 max-w-[1400px] justify-center items-center mx-auto mb-16 lg:mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
            {videos.map((video, index) => (
                <motion.div 
                  key={index}
                  className="min-w-[280px] h-[400px] rounded-3xl border backdrop-blur-2xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#ffffff0e] bg-[#ffffff14] p-8 flex flex-col justify-center items-center text-center group hover:border-[#00B8D9]/50 transition-all duration-500"
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <video.icon className="text-3xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{video.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{video.description}</p>
                </motion.div>
            ))}
        </motion.div>
        
        {/* CTA Section */}
        <motion.div 
          className="bg-gradient-to-r from-[#1F3C88] to-[#00B8D9] rounded-3xl shadow-xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Let us help you achieve your digital marketing goals with our proven strategies and innovative approach.
            Start your journey to digital success today.
          </p>
          <motion.button 
            className="bg-white text-[#1F3C88] font-semibold py-4 px-8 rounded-full hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
            <FiArrowUpRight />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default DigitalMarketingPage;