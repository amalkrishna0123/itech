import { FiArrowUpRight, FiPlay, FiCheckCircle } from "react-icons/fi";
import {
  FiTrendingUp,
  FiUsers,
  FiTarget,
  FiAward,
  FiStar,
  FiZap,
  FiShield,
  FiGlobe,
} from "react-icons/fi";
import LogoloopImporting from "../Animations/LogoloopImporting";
import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";
import img4 from "../../assets/img4.jpg";
import HeroSection from "../ScrollAnimation.jsx/HeroSection";
import CircularGallery from "../ScrollAnimation.jsx/CircularGallery";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Beams from "../Animations/Beams";
import DigitalMarketingPage from "./DigitalMarketingPage";
import Footer from "../Footer/Footer";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiTwitter, FiInstagram, FiLinkedin, FiFacebook } from "react-icons/fi";
import aboutimg from "../../assets/about.jpg";
import TextReveal from "./TextReveal";
import Testimonials from "../Testimonials/Testimonials";
import avatar1 from '../../assets/avatar-alex.png'
import avatar2 from '../../assets/avatar-cameron.png'
import avatar3 from '../../assets/avatar-christin.png'
import avatar4 from '../../assets/avatar-james.png'
import avatar5 from '../../assets/avatar-jennifer.png'
import avatar6 from '../../assets/avatar-martina.png'


gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "#services",
        start: "top top",
        end: "+=1500", // tweak length
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // self.progress gives 0 → 1 during pin duration
          // You can pass this to CircularGallery via props or a callback
          console.log("progress:", self.progress);
        },
      });
    });

    return () => ctx.revert();
  }, []);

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
      gsap.fromTo(
        ".why-choose-item",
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
            toggleActions: "play none none reverse",
          },
        }
      );

      // Enhanced service card animations
      gsap.fromTo(
        ".service-card",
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
            toggleActions: "play none none reverse",
          },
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
          scrub: true,
        },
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
      avatar: "👩‍💼",
    },
    {
      name: "Michael Chen",
      role: "Marketing Director, GrowthCo",
      text: "The team's expertise in digital marketing is unmatched. They delivered results that exceeded our expectations.",
      rating: 5,
      avatar: "👨‍💼",
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, EcoBrand",
      text: "Professional, creative, and results-driven. Itech helped us build a brand that truly connects with our audience.",
      avatar: "👩‍🎨",
    },
  ];

  const whyChooseUs = [
    {
      icon: <FiTrendingUp className="text-4xl" />,
      title: "Proven Results",
      description:
        "Track record of delivering measurable growth and ROI for businesses across industries",
      color: "from-[#00B8D9] to-[#1F3C88]",
    },
    {
      icon: <FiUsers className="text-4xl" />,
      title: "Expert Team",
      description:
        "Certified professionals with years of experience in digital marketing and brand development",
      color: "from-[#FF7043] to-[#6A1B9A]",
    },
    {
      icon: <FiTarget className="text-4xl" />,
      title: "Custom Strategies",
      description:
        "Tailored approaches designed specifically for your brand's unique goals and audience",
      color: "from-[#1F3C88] to-[#00B8D9]",
    },
    {
      icon: <FiAward className="text-4xl" />,
      title: "Award-Winning",
      description:
        "Recognized for excellence in digital marketing and creative campaign execution",
      color: "from-[#6A1B9A] to-[#FF7043]",
    },
  ];

  const featuredServices = [
    {
      title: "Social Media Management",
      description:
        "Complete social media strategy and content creation that drives engagement and builds communities.",
      icon: "📱",
      features: [
        "Content Creation",
        "Community Management",
        "Analytics & Reporting",
        "Influencer Partnerships",
      ],
      color: "from-[#00B8D9] to-[#1F3C88]",
    },
    {
      title: "PPC Advertising",
      description:
        "Targeted paid advertising campaigns that convert visitors into customers with precision targeting.",
      icon: "🎯",
      features: [
        "Google Ads",
        "Facebook Ads",
        "Remarketing",
        "Conversion Optimization",
      ],
      color: "from-[#FF7043] to-[#6A1B9A]",
    },
    {
      title: "SEO Optimization",
      description:
        "Improve your search rankings and organic traffic with comprehensive SEO strategies.",
      icon: "🔍",
      features: [
        "Technical SEO",
        "Content Optimization",
        "Link Building",
        "Local SEO",
      ],
      color: "from-[#1F3C88] to-[#00B8D9]",
    },
    {
      title: "Brand Development",
      description:
        "Build a strong, memorable brand identity that resonates with your target audience.",
      icon: "🎨",
      features: [
        "Logo Design",
        "Brand Guidelines",
        "Visual Identity",
        "Brand Strategy",
      ],
      color: "from-[#6A1B9A] to-[#FF7043]",
    },
  ];

  const stats = [
    { number: "500+", label: "Projects Completed", icon: <FiCheckCircle /> },
    { number: "150+", label: "Happy Clients", icon: <FiUsers /> },
    { number: "95%", label: "Client Satisfaction", icon: <FiStar /> },
    { number: "24/7", label: "Support Available", icon: <FiShield /> },
  ];

  return (
    <div className="flex flex-col bg-[#FCF8DD] justify-center items-center overflow-hidden">
      {/* Enhanced Home Banner */}
      <section className="hero-section pt-24 bg-[#FCF8DD] from-[#0A0A0A] via-[#1A1A1A] to-[#0F0F0F] flex flex-col justify-center items-center w-full relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-[#00B8D9]/20 to-[#1F3C88]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-[#FF7043]/20 to-[#6A1B9A]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="absolute z-20 top-0 bottom-0 left-0 right-0 backdrop-blur-sm"></div>

        <div className="hidden lg:flex flex-col gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-30">
          {stats.map((stat, index) => (
            <motion.div
              key={`left-rail-${index}`}
              className="group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="bg-[#ffffff49] backdrop-blur-lg rounded-2xl p-4 border border-[#fff] group-hover:border-[#00B8D9]/50 transition-all duration-500">
                <div className="text-[#00B8D9] text-xl mb-1 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-[#000] mb-0.5">
                  {stat.number}
                </div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="hidden lg:flex flex-col items-center gap-6 absolute right-6 top-1/2 -translate-y-1/2 z-30">
          <motion.a
            href="#"
            aria-label="Visit Twitter"
            className="p-3 rounded-full bg-white border border-white/10 hover:border-[#00B8D9]/50 text-[#00B8D9] hover:text-white transition-all backdrop-blur-lg"
            whileHover={{ scale: 1.08, y: -2 }}
          >
            <FiTwitter className="h-5 w-5" />
          </motion.a>
          <motion.a
            href="#"
            aria-label="Visit Instagram"
            className="p-3 rounded-full bg-white border border-white/10 hover:border-[#00B8D9]/50 text-[#00B8D9] hover:text-white transition-all backdrop-blur-lg"
            whileHover={{ scale: 1.08, y: -2 }}
          >
            <FiInstagram className="h-5 w-5" />
          </motion.a>
          <motion.a
            href="#"
            aria-label="Visit LinkedIn"
            className="p-3 rounded-full bg-white border border-white/10 hover:border-[#00B8D9]/50 text-[#00B8D9] hover:text-white transition-all backdrop-blur-lg"
            whileHover={{ scale: 1.08, y: -2 }}
          >
            <FiLinkedin className="h-5 w-5" />
          </motion.a>
          <motion.a
            href="#"
            aria-label="Visit Facebook"
            className="p-3 rounded-full bg-white border border-white/10 hover:border-[#00B8D9]/50 text-[#00B8D9] hover:text-white transition-all backdrop-blur-lg"
            whileHover={{ scale: 1.08, y: -2 }}
          >
            <FiFacebook className="h-5 w-5" />
          </motion.a>
        </div>

        {/* Content */}
        <div className="relative z-30 flex flex-col items-center justify-center text-center px-4 lg:px-20 max-w-7xl">
          <motion.h1
            className="text-6xl md:text-8xl lg:text-8xl font-bold mb-8 xl:leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          >
            <span className="bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Fuel Your Brand&apos;s
            </span>
            <span className="block bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Digital Growth
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-xl mb-12 max-w-5xl leading-relaxed text-gray-600"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            From social media strategy and content creation to ad boosting and
            campaign optimization, we help businesses connect with their
            audience, engage meaningfully, and convert online through
            data-driven solutions that drive sustainable growth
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
              className="group relative px-8 py-4 rounded-full text-lg font-semibold border border-black/20 hover:border-white/40 transition-all duration-300 overflow-hidden backdrop-blur-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-3 bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] bg-clip-text text-transparent">
                <FiPlay className="text-[#00B8D9]" />
                Watch Our Story
              </span>
            </motion.button>
          </motion.div>

          {/* Stats Section (mobile/tablet). Kept intact, hidden on large screens. */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl lg:hidden"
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
                <div className="bg-[#ffffff43] backdrop-blur-lg rounded-2xl p-6 border border-white group-hover:border-[#00B8D9]/50 transition-all duration-500">
                  <div className="text-[#00B8D9] text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-500 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="min-h-screen w-full relative flex flex-col justify-center items-center">
        <div>
          <div className="absolute top-0 bottom-0 left-0 right-0">
            <img
              src={aboutimg}
              alt=""
              className="w-full h-full object-cover mix-blend-screen"
            />
          </div>
          <div className="absolute top-0 h-[200px] z-10 left-0 right-0 bg-gradient-to-b from-[#FCF8DD] to-transparent"></div>
          <div></div>
          <div className="absolute bottom-0 h-[200px] z-10 left-0 right-0 bg-gradient-to-b from-transparent to-[#FCF8DD]"></div>
          <div className="relative z-20 px-2">
            <h2 className="text-6xl lg:text-7xl xl:text-8xl bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent mb-5 font-semibold">
              About Us
            </h2>
            <div>
              <TextReveal />
            </div>
            <div className="flex  md:justify-end">
              <button className="group relative bg-gradient-to-r from-[#FF7043] to-[#1F3C88] text-white pl-10 pr-16 flex items-center py-4 rounded-full text-lg font-semibold overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,184,217,0.4)] transition-all duration-500">
                <span className="font-medium">View More Details</span>
                <span className="absolute right-2 p-2 rounded-full bg-[#fff] text-[#1F3C88] text-lg border border-[#00B8D9] group-hover:bg-[#00B8D9] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 transition-all duration-300">
                  <FiArrowUpRight />
                </span>
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#00B8D920] to-[#ffffff10] transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced About Section - 1 */}
      <section className="h-screen bg-[#] from-[#1A1A1A] to-[#0A0A0A] flex flex-col justify-center items-center w-full relative overflow-hidden">
        <div className="h-full w-full">
          <motion.div
            className="max-w-[1200px] grid grid-cols-1 gap-5 overflow-hidden mb-20 mx-auto bg-white/5 backdrop-blur-lg border border-white/10 h-[500px] w-full relative rounded-3xl px-10 md:grid md:grid-cols-2 items-center shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Left Text */}
            <div className="text-white text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#000] via-[#000] to-[#000] bg-clip-text text-transparent">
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

      <section className="h-[130vh]"></section>

      {/* Enhanced Featured Services Section */}
      <section
        id="featured-services"
        className="min-h-screen bg-[#] from-[#1A1A1A] to-[#0A0A0A] flex flex-col justify-center items-center w-full py-20 relative overflow-hidden"
      >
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
            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Featured Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital solutions designed to accelerate your
              brand's growth and maximize online presence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredServices.map((service, index) => (
              <motion.div
                key={index}
                className="service-card group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden cursor-pointer"
                whileHover={{}}
                initial={{ opacity: 0, y: 100, rotationX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotationX: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="flex items-start gap-6 mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                    >
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-600 text-2xl font-bold mb-3 group-hover:text-[#00B8D9] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-2 text-sm"
                      >
                        <FiCheckCircle className="text-[#00B8D9] flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    className="w-full bg-white/10 backdrop-blur-lg text-gray-500 py-3 px-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[#00B8D9]/50"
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

      {/* Enhanced Why Choose Us Section */}
      <section
        id="why-choose-us"
        className="min-h-screen bg-[#] from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full py-10 relative overflow-hidden"
      >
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
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent leading-tight">
              The Itech Advantage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine creativity with data-driven strategies to deliver
              exceptional results that drive real business growth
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
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                    >
                      <div className="text-white">{item.icon}</div>
                    </div>
                  </div>
                  <h3 className="text-gray-600 text-xl font-bold mb-4 group-hover:text-[#00B8D9] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Client Testimonials Section */}
      <section className="min-h-screen bg-[#] from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full py-10 relative overflow-hidden">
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
            <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent">
              Client Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it - hear from the businesses we've
              helped grow and succeed
            </p>
          </motion.div>

          <div className="mx-auto max-w-7xl">
            {/* Testimonials - Row 1 */}
            <div className="mt-14 grid grid-cols-12 gap-5">
              <Testimonials
                className="col-span-12 md:col-span-4"
                avatarSrc={avatar1}
                alt="Jennifer avatar"
                text="Lorem ipsum dolor sit amet, consectetur adipiscing elit"
                handle="jennifer.a"
              />

              <Testimonials
                className="col-span-12 md:col-span-4"
                avatarSrc="/avatar-james.png"
                alt="James avatar"
                text="I just love how these people build this system"
                handle="jamescron"
              />

              <Testimonials
                className="col-span-12 md:col-span-4"
                avatarSrc="/avatar-cameron.png"
                alt="Cameron avatar"
                text="A must have UI kit for building my landing pages"
                handle="camerondi"
              />
            </div>

            {/* Testimonials - Row 2 with varied widths */}
            <div className="mt-5 grid grid-cols-12 gap-5">
              <Testimonials
                className="col-span-12 md:col-span-6"
                avatarSrc="/avatar-alex.png"
                alt="Alex avatar"
                text="A must have UI kit for building my landing pages"
                handle="alexborm"
              />

              <Testimonials
                className="col-span-12 md:col-span-3"
                avatarSrc="/avatar-martina.png"
                alt="Martina avatar"
                text="Lorem ipsum dolor sit amet, consectetur adipiscing elit"
                handle="martina"
              />

              <Testimonials
                className="col-span-12 md:col-span-3"
                avatarSrc="/avatar-christin.png"
                alt="Christin avatar"
                text="I just love how these people build this system"
                handle="christin.ja"
              />
            </div>

            {/* Bottom link */}
            {/* <div className="mt-16 flex justify-center">
              <a
                href="#"
                className="text-blue-400/90 hover:text-blue-300 transition-colors text-base md:text-lg"
              >
                Read All 2,482 Reviews
                <span className="block h-px w-full bg-blue-400/40 mt-2" />
              </a>
            </div> */}
          </div>
        </div>
      </section>

      {/* Enhanced Why Choose us */}
      <section className="flex flex-col mb-10 justify-center items-center max-w-[1200px] w-full relative overflow-hidden">
        {/* <DigitalMarketingPage /> */}
        <motion.div
          className="bg-gradient-to-r from-[#1F3C88] to-[#00B8D9]  w-full rounded-3xl shadow-xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Let us help you achieve your digital marketing goals with our proven
            strategies and innovative approach. Start your journey to digital
            success today.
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
      </section>

      {/* Enhanced Contact Section */}
      <section className="pt-5 h-full bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] flex flex-col justify-center items-center w-full relative overflow-hidden">
        <div className="w-full">
          <Footer />
        </div>
      </section>
    </div>
  );
};

export default Home;
