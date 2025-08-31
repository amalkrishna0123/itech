import { FiArrowUpRight, FiPlay, FiCheckCircle } from "react-icons/fi";
import { FiTrendingUp, FiUsers, FiTarget, FiAward, FiStar, FiZap, FiShield, FiGlobe } from "react-icons/fi";
import LogoloopImporting from "../Animations/LogoloopImporting";
import img1 from "../../assets/img1.jpg"
import img2 from "../../assets/img2.jpg"
import img3 from "../../assets/img3.jpg"
import img4 from "../../assets/img4.jpg"
import HeroSection from "../ScrollAnimation.jsx/HeroSection";
import CircularGallery from "../ScrollAnimation.jsx/CircularGallery";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Beams from "../Animations/Beams";
import DigitalMarketingPage from "./DigitalMarketingPage";
import Footer from "../Footer/Footer";
import { motion, useScroll, useTransform } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Enhanced scroll animations
      ScrollTrigger.create({
        trigger: "#services",
        start: "top top",
        end: "+=1500",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          console.log("progress:", self.progress);
        },
      });

      // Improved fade-in animations
      gsap.fromTo(".why-choose-item",
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#why-choose-us",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Enhanced service card animations
      gsap.fromTo(".service-card",
        { opacity: 0, y: 100, rotationX: 15 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: "#featured-services",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Parallax effect for hero section
      gsap.to(".hero-parallax", {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  // Auto-rotate testimonials with improved timing
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      text: "Itech DigiServices transformed our online presence completely. Our engagement rates increased by 300% within the first quarter.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Michael Chen",
      role: "Marketing Director, GrowthCo",
      text: "The team's expertise in digital marketing is unmatched. They delivered results that exceeded our expectations.",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, EcoBrand",
      text: "Professional, creative, and results-driven. Itech helped us build a brand that truly connects with our audience.",
      avatar: "👩‍🎨"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FiTrendingUp className="text-4xl" />,
      title: "Proven Results",
      description: "Track record of delivering measurable growth and ROI for businesses across industries",
      color: "from-[#00B8D9] to-[#1F3C88]"
    },
    {
      icon: <FiUsers className="text-4xl" />,
      title: "Expert Team",
      description: "Certified professionals with years of experience in digital marketing and brand development",
      color: "from-[#FF7043] to-[#6A1B9A]"
    },
    {
      icon: <FiTarget className="text-4xl" />,
      title: "Custom Strategies",
      description: "Tailored approaches designed specifically for your brand's unique goals and audience",
      color: "from-[#1F3C88] to-[#00B8D9]"
    },
    {
      icon: <FiAward className="text-4xl" />,
      title: "Award-Winning",
      description: "Recognized for excellence in digital marketing and creative campaign execution",
      color: "from-[#6A1B9A] to-[#FF7043]"
    }
  ];

  const featuredServices = [
    {
      title: "Social Media Management",
      description: "Complete social media strategy and content creation that drives engagement and builds communities.",
      icon: "📱",
      features: ["Content Creation", "Community Management", "Analytics & Reporting", "Influencer Partnerships"],
      color: "from-[#00B8D9] to-[#1F3C88]"
    },
    {
      title: "PPC Advertising",
      description: "Targeted paid advertising campaigns that convert visitors into customers with precision targeting.",
      icon: "🎯",
      features: ["Google Ads", "Facebook Ads", "Remarketing", "Conversion Optimization"],
      color: "from-[#FF7043] to-[#6A1B9A]"
    },
    {
      title: "SEO Optimization",
      description: "Improve your search rankings and organic traffic with comprehensive SEO strategies.",
      icon: "🔍",
      features: ["Technical SEO", "Content Optimization", "Link Building", "Local SEO"],
      color: "from-[#1F3C88] to-[#00B8D9]"
    },
    {
      title: "Brand Development",
      description: "Build a strong, memorable brand identity that resonates with your target audience.",
      icon: "🎨",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"],
      color: "from-[#6A1B9A] to-[#FF7043]"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed", icon: <FiCheckCircle /> },
    { number: "150+", label: "Happy Clients", icon: <FiUsers /> },
    { number: "95%", label: "Client Satisfaction", icon: <FiStar /> },
    { number: "24/7", label: "Support Available", icon: <FiShield /> }
  ];

  return (
    <div className="flex flex-col justify-center items-center overflow-hidden">
      {/* Enhanced Home Banner */}
      <section className="hero-section h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] flex flex-col justify-center items-center w-full relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-[#00B8D9]/20 to-[#1F3C88]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-[#FF7043]/20 to-[#6A1B9A]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="absolute z-20 top-0 bottom-0 left-0 right-0 backdrop-blur-sm"></div>
        
        {/* Content */}
        <div className="relative z-30 flex flex-col items-center justify-center text-center px-4 lg:px-20 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <span className="inline-block bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-6 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-lg border border-white/10">
              🚀 Leading Digital Marketing Agency
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          >
            <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              Fuel Your Brand's
            </span>
            <span className="block bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Digital Growth
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-12 max-w-5xl leading-relaxed text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            From social media strategy to ad boosting, we help businesses connect, engage, and convert online with data-driven solutions.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <motion.button 
              className="group relative bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-8 py-4 rounded-full text-lg font-semibold overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,184,217,0.4)] transition-all duration-500"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                Get Started Today
                <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.button>
            
            <motion.button 
              className="group relative bg-white/10 backdrop-blur-lg text-white px-8 py-4 rounded-full text-lg font-semibold border border-white/20 hover:border-white/40 transition-all duration-500 overflow-hidden"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-3">
                <FiPlay className="text-[#00B8D9]" />
                Watch Our Story
              </span>
            </motion.button>
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 group-hover:border-[#00B8D9]/50 transition-all duration-500">
                  <div className="text-[#00B8D9] text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <div className="w-full h-full object-cover absolute">
          <Beams
            beamWidth={2}
            beamHeight={15}
            beamNumber={12}
            lightColor="#ffffff"
            speed={2}
            noiseIntensity={1.75}
            scale={0.2}
            rotation={0}
          />
        </div>
      </section>

      {/* Enhanced Why Choose Us Section */}
      <section id="why-choose-us" className="min-h-screen bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              Why Choose Us
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              The Itech Advantage
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We combine creativity with data-driven strategies to deliver exceptional results that drive real business growth
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div 
                key={index} 
                className="why-choose-item group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                      <div className="text-white">
                        {item.icon}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-white text-xl font-bold mb-4 group-hover:text-[#00B8D9] transition-colors duration-300">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Featured Services Section */}
      <section id="featured-services" className="min-h-screen bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex flex-col justify-center items-center w-full py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-r from-[#1F3C88]/10 to-[#00B8D9]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-gradient-to-r from-[#6A1B9A]/10 to-[#FF7043]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              Our Services
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              Featured Solutions
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital solutions designed to accelerate your brand's growth and maximize online presence
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredServices.map((service, index) => (
              <motion.div 
                key={index} 
                className="service-card group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden cursor-pointer"
                whileHover={{ y: -15, scale: 1.02 }}
                initial={{ opacity: 0, y: 100, rotationX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotationX: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-start gap-6 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white text-2xl font-bold mb-3 group-hover:text-[#00B8D9] transition-colors duration-300">{service.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm">
                        <FiCheckCircle className="text-[#00B8D9] flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <motion.button 
                    className="w-full bg-white/10 backdrop-blur-lg text-white py-3 px-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[#00B8D9]/50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Learn More</span>
                    <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Client Testimonials Section */}
      <section className="min-h-screen bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-[#00B8D9]/10 to-[#1F3C88]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#FF7043]/10 to-[#6A1B9A]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              Testimonials
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              Client Success Stories
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it - hear from the businesses we've helped grow and succeed
            </p>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-12 shadow-2xl">
              <div className="flex items-center mb-8">
                <div className="text-4xl mr-4">{testimonials[currentTestimonial].avatar}</div>
                <div>
                  <div className="flex items-center mb-2">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <FiStar key={i} className="text-[#00B8D9] text-xl mr-1" />
                    ))}
                  </div>
                  <h4 className="text-white text-lg font-semibold">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-[#00B8D9] text-sm">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
              <p className="text-white text-xl md:text-2xl leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>
            </div>
            
            <div className="flex justify-center mt-8 space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-[#00B8D9] scale-125' : 'bg-white/40 hover:bg-white/60'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced About Section - 1 */}
      <section className="h-screen bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex flex-col justify-center items-center w-full relative overflow-hidden">
        <div className="h-full w-full">
          <motion.div 
            className="max-w-[1200px] overflow-hidden mb-20 mx-auto bg-white/5 backdrop-blur-lg border border-white/10 h-[500px] w-full relative rounded-3xl px-10 md:grid md:grid-cols-2 items-center shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Left Text */}
            <div className="text-white text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                Empower anything
              </span>
              <span className="block bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
                to transact on-chain
              </span>
            </div>

            {/* Right Auto-Scroll Section */}
            <div className="relative h-[500px] overflow-hidden">
              <div className="animate-scroll flex flex-col gap-3">
                {Array(2)
                  .fill([
                    {
                      title: "Smart Contracts",
                      desc: "Secure and reliable blockchain agreements",
                      sub: "Ethereum, Polygon, Solana",
                    },
                    {
                      title: "DeFi Integration",
                      desc: "Bring finance on-chain with ease",
                      sub: "DEX, Lending, Staking",
                    },
                    {
                      title: "NFT Solutions",
                      desc: "Power unique digital assets and ownership",
                      sub: "ERC721, ERC1155, Marketplaces",
                    },
                    {
                      title: "Payments",
                      desc: "Frictionless blockchain payments",
                      sub: "USDT, USDC, Stablecoins",
                    },
                    {
                      title: "DAOs",
                      desc: "Governance and community coordination",
                      sub: "Voting, Treasury, Multi-sig",
                    },
                  ])
                  .flat()
                  .map((item, i) => (
                    <motion.div
                      key={i}
                      className="px-5 py-3 bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg gap-5 flex items-center hover:bg-white/20 transition-all duration-300"
                      whileHover={{ scale: 1.02, x: 10 }}
                    >
                      {/* Icon */}
                      <div className="flex items-center justify-center bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] rounded-2xl w-[20%] h-[100px] text-white text-3xl font-bold">
                        ⚡
                      </div>

                      {/* Text */}
                      <div className="text-white w-[80%]">
                        <div className="text-sm text-[#00B8D9] font-medium">
                          {item.title}
                        </div>
                        <div className="font-semibold">{item.desc}</div>
                        <div className="text-sm text-gray-300">{item.sub}</div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* Logo Loop */}
          <LogoloopImporting />
        </div>
      </section>

      {/* Enhanced About Section - 2 */}
      <section className="relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full overflow-hidden">
        <HeroSection img1={img1} img2={img2} img3={img3} img4={img4} />
      </section>

      {/* Enhanced Why Choose us */}
      <section className="min-h-screen bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex flex-col justify-center items-center pt-32 w-full relative overflow-hidden">
        <DigitalMarketingPage />
      </section>

      {/* Enhanced Contact Section */}
      <section className="pt-32 h-full bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full relative overflow-hidden">
        <div className="w-full px-2">
          <Footer />
        </div>
      </section>
    </div>
  );
}

export default Home
