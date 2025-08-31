import React, { useState } from 'react';
import { 
  FiInstagram, 
  FiTrendingUp, 
  FiEdit3, 
  FiUsers, 
  FiBarChart, 
  FiArrowRight, 
  FiCheckCircle, 
  FiStar, 
  FiZap,
  FiGlobe,
  FiCode,
  FiSmartphone,
  FiLayers,
  FiDollarSign,
  FiPenTool,
  FiTarget,
  FiAward,
  FiShield,
  FiHeart,
  FiClock,
  FiHexagon
} from 'react-icons/fi';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      id: 1,
      icon: FiInstagram,
      title: "Social Media Promotions",
      description: "Strategic social media campaigns across all platforms to boost engagement, build communities, and drive conversions.",
      features: [
        "Platform-specific content strategy",
        "Community management & engagement",
        "Paid social advertising campaigns",
        "Influencer collaboration & partnerships",
        "Social media analytics & reporting",
        "Brand reputation management"
      ],
      color: "from-[#E1306C] to-[#833AB4]",
      accentColor: "#E1306C",
      bgPattern: "radial-gradient(circle at 20% 80%, rgba(225, 48, 108, 0.1) 0%, transparent 50%)"
    },
    {
      id: 2,
      icon: FiGlobe,
      title: "Web Design",
      description: "Stunning, user-centric website designs that captivate visitors and drive conversions with modern aesthetics.",
      features: [
        "Responsive UI/UX design",
        "Brand identity integration",
        "User experience optimization",
        "Mobile-first design approach",
        "Interactive design elements",
        "Conversion-focused layouts"
      ],
      color: "from-[#667eea] to-[#764ba2]",
      accentColor: "#667eea",
      bgPattern: "radial-gradient(circle at 80% 20%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)"
    },
    {
      id: 3,
      icon: FiCode,
      title: "Web Development",
      description: "Full-stack web development solutions with cutting-edge technologies for scalable, fast, and secure websites.",
      features: [
        "Custom web applications",
        "E-commerce development",
        "CMS integration",
        "API development & integration",
        "Performance optimization",
        "Security implementation"
      ],
      color: "from-[#11998e] to-[#38ef7d]",
      accentColor: "#11998e",
      bgPattern: "radial-gradient(circle at 20% 20%, rgba(17, 153, 142, 0.1) 0%, transparent 50%)"
    },
    {
      id: 4,
      icon: FiSmartphone,
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.",
      features: [
        "iOS & Android development",
        "Cross-platform solutions",
        "UI/UX design for mobile",
        "App store optimization",
        "Push notification systems",
        "Analytics integration"
      ],
      color: "from-[#f093fb] to-[#f5576c]",
      accentColor: "#f093fb",
      bgPattern: "radial-gradient(circle at 80% 80%, rgba(240, 147, 251, 0.1) 0%, transparent 50%)"
    },
    {
      id: 5,
      icon: FiLayers,
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs with scalable architecture and modern technologies.",
      features: [
        "Custom software solutions",
        "Enterprise applications",
        "Database design & optimization",
        "Cloud deployment & hosting",
        "Software maintenance & support",
        "Integration services"
      ],
      color: "from-[#4facfe] to-[#00f2fe]",
      accentColor: "#4facfe",
      bgPattern: "radial-gradient(circle at 50% 50%, rgba(79, 172, 254, 0.1) 0%, transparent 50%)"
    },
    {
      id: 6,
      icon: FiTrendingUp,
      title: "AI & Manual Trading",
      description: "Advanced trading solutions combining artificial intelligence with expert manual strategies for optimal market performance.",
      features: [
        "AI-powered trading algorithms",
        "Manual trading strategies",
        "Risk management systems",
        "Market analysis & insights",
        "Portfolio optimization",
        "Real-time monitoring"
      ],
      color: "from-[#fa709a] to-[#fee140]",
      accentColor: "#fa709a",
      bgPattern: "radial-gradient(circle at 30% 70%, rgba(250, 112, 154, 0.1) 0%, transparent 50%)"
    },
    {
      id: 7,
      icon: FiHexagon,
      title: "Bitcoin Currency Services",
      description: "Comprehensive cryptocurrency services including trading, wallet management, and blockchain solutions.",
      features: [
        "Cryptocurrency trading",
        "Wallet development & security",
        "Blockchain consulting",
        "DeFi solutions",
        "Smart contract development",
        "Crypto payment integration"
      ],
      color: "from-[#f7971e] to-[#ffd200]",
      accentColor: "#f7971e",
      bgPattern: "radial-gradient(circle at 70% 30%, rgba(247, 151, 30, 0.1) 0%, transparent 50%)"
    },
    {
      id: 8,
      icon: FiPenTool,
      title: "Graphic Design",
      description: "Creative visual solutions that communicate your brand message effectively across all digital and print media.",
      features: [
        "Brand identity design",
        "Marketing collateral",
        "Digital illustrations",
        "Print design solutions",
        "Logo & branding",
        "Visual content creation"
      ],
      color: "from-[#a8edea] to-[#fed6e3]",
      accentColor: "#a8edea",
      bgPattern: "radial-gradient(circle at 60% 40%, rgba(168, 237, 234, 0.1) 0%, transparent 50%)"
    }
  ];

  const whyChooseUs = [
    {
      icon: FiZap,
      title: "Lightning Fast Delivery",
      description: "We deliver results quickly without compromising on quality. See improvements in your digital presence within weeks.",
      color: "#00B8D9"
    },
    {
      icon: FiStar,
      title: "Proven Excellence",
      description: "Our track record speaks for itself. We've helped hundreds of businesses achieve their digital marketing goals.",
      color: "#FF7043"
    },
    {
      icon: FiShield,
      title: "Reliable Support",
      description: "24/7 support and dedicated account managers ensure your projects stay on track and exceed expectations.",
      color: "#6A1B9A"
    },
    {
      icon: FiTarget,
      title: "Results-Driven",
      description: "Every strategy is designed with measurable outcomes in mind. We focus on ROI and real business growth.",
      color: "#1F3C88"
    },
    {
      icon: FiHeart,
      title: "Passionate Team",
      description: "Our team is passionate about digital marketing and committed to your success. We treat your business like our own.",
      color: "#E1306C"
    },
    {
      icon: FiAward,
      title: "Industry Recognition",
      description: "Award-winning strategies and industry recognition for excellence in digital marketing and development.",
      color: "#11998e"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Analysis",
      description: "We deep-dive into your business, analyze your market, competitors, and identify opportunities for growth.",
      icon: FiTarget,
      color: "from-[#667eea] to-[#764ba2]"
    },
    {
      step: "02", 
      title: "Strategy Development",
      description: "Create a comprehensive digital strategy tailored to your specific goals, budget, and timeline.",
      icon: FiBarChart,
      color: "from-[#f093fb] to-[#f5576c]"
    },
    {
      step: "03",
      title: "Implementation",
      description: "Execute the strategy with precision, leveraging cutting-edge tools and best practices.",
      icon: FiZap,
      color: "from-[#4facfe] to-[#00f2fe]"
    },
    {
      step: "04",
      title: "Optimization & Growth",
      description: "Continuously monitor, analyze, and optimize campaigns for maximum performance and ROI.",
      icon: FiTrendingUp,
      color: "from-[#43e97b] to-[#38f9d7]"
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
    <div className="min-h-screen bg-[#FCF8DD] from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] text-gray-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-[#00B8D9]/15 to-[#1F3C88]/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-[#FF7043]/15 to-[#6A1B9A]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-[#E1306C]/10 to-[#833AB4]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        {/* Floating Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#00B8D9] rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-[#FF7043] rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-[#6A1B9A] rounded-full animate-bounce" style={{ animationDelay: '5s' }}></div>
      </div>

      {/* Hero Banner Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-[#00B8D9] via-[#FF7043] to-[#6A1B9A] bg-clip-text text-transparent">
                Our Services
              </h1>
              {/* <div className="absolute -inset-1 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-lg blur opacity-25 animate-pulse"></div> */}
            </div>
            
            <p className="text-xl md:text-3xl text-gray-600 max-w-5xl mx-auto leading-relaxed mb-12 font-light">
              Comprehensive digital solutions to transform your business and accelerate growth in the digital landscape
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {["Digital Marketing", "Development", "Design", "Trading", "Crypto"].map((tag, index) => (
                <span 
                  key={index}
                  className="px-6 py-3 bg-white/80 backdrop-blur-lg rounded-full border border-gray-200 text-sm font-medium hover:bg-white transition-all duration-300 cursor-pointer text-gray-700 hover:text-gray-900 shadow-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: "500+", label: "Projects Completed" },
                { number: "200+", label: "Happy Clients" },
                { number: "50+", label: "Team Members" },
                { number: "5+", label: "Years Experience" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#00B8D9] to-[#FF7043] bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-500 text-sm mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">
              Service Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              From digital marketing to blockchain solutions, we offer comprehensive services to meet all your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group relative bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-500 overflow-hidden cursor-pointer shadow-lg hover:shadow-xl"
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                style={{ 
                  background: hoveredService === service.id ? service.bgPattern : undefined,
                  transform: hoveredService === service.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                {/* Icon container */}
                <div className="relative z-10 mb-6">
                  <div 
                    className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                    style={{
                      boxShadow: hoveredService === service.id ? `0 20px 40px ${service.accentColor}40` : undefined
                    }}
                  >
                    <service.icon className="text-2xl text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#00B8D9] transition-colors duration-300 text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <FiCheckCircle className="text-[#00B8D9] flex-shrink-0 text-xs" />
                        <span className="text-xs text-gray-500">{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-xs text-gray-400">+{service.features.length - 3} more features</div>
                    )}
                  </div>

                  {/* CTA */}
                  <button className="w-full bg-white/80 text-gray-800 py-2 px-4 rounded-xl border border-gray-200 hover:bg-white hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[#00B8D9]/50 text-sm font-medium">
                    <span>Explore</span>
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300 text-xs" />
                  </button>
                </div>

                {/* Hover glow effect */}
                {hoveredService === service.id && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#FF7043] to-[#6A1B9A] bg-clip-text text-transparent">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We don't just deliver services – we create partnerships that drive sustainable growth and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-lg rounded-3xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 overflow-hidden cursor-pointer hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div 
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${reason.color}15 0%, transparent 70%)`
                    }}
                  ></div>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div 
                    className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${reason.color}, ${reason.color}80)`,
                      boxShadow: `0 10px 30px ${reason.color}40`
                    }}
                  >
                    <reason.icon className="text-3xl text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 text-center group-hover:text-[#00B8D9] transition-colors duration-300 text-gray-800">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-center">
                    {reason.description}
                  </p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: reason.color }}></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" style={{ backgroundColor: reason.color }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#43e97b] to-[#38f9d7] bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              A proven methodology that ensures exceptional results every time
            </p>
          </div>

          {/* Desktop Process Flow */}
          <div className="hidden lg:block relative">
            {/* Connection Lines */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#667eea] via-[#f093fb] via-[#4facfe] to-[#43e97b] transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-4 gap-8">
              {processSteps.map((process, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 cursor-pointer"
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${process.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500 rounded-3xl`}></div>

                  <div className="relative z-10 text-center">
                    {/* Step number */}
                    <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                      {process.step}
                    </div>

                    {/* Icon */}
                    <div className={`w-20 h-20 bg-gradient-to-r ${process.color} rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <process.icon className="text-3xl text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-4 group-hover:text-[#00B8D9] transition-colors duration-300 text-gray-800">{process.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {process.description}
                    </p>
                  </div>

                  {/* Progress indicator */}
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-full flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                    <FiCheckCircle className="text-white text-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Process Flow */}
          <div className="lg:hidden space-y-8">
            {processSteps.map((process, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 bg-gradient-to-r ${process.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <process.icon className="text-2xl text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{process.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{process.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Process Benefits */}
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FiClock,
                title: "Time Efficient",
                description: "Streamlined processes that save you time while delivering superior results"
              },
              {
                icon: FiTarget,
                title: "Goal Oriented",
                description: "Every step is designed to achieve your specific business objectives"
              },
              {
                icon: FiTrendingUp,
                title: "Scalable Solutions",
                description: "Processes that grow and adapt with your business requirements"
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="text-2xl text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-gray-800">{benefit.title}</h4>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00B8D9] via-[#FF7043] to-[#6A1B9A] bg-clip-text text-transparent">
            Ready to Transform Your Business?
          </h2>
                      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how our comprehensive digital solutions can accelerate your growth and maximize your online potential
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-[#FF7043] hover:to-[#6A1B9A] transition-all duration-500 hover:scale-105 shadow-lg flex items-center gap-3 group">
              <span>Get Started Today</span>
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="bg-white/80 backdrop-blur-lg text-gray-800 px-10 py-4 rounded-full text-lg font-semibold border border-gray-200 hover:bg-white transition-all duration-300 flex items-center gap-3 group shadow-lg hover:shadow-xl">
              <span>View Portfolio</span>
              <FiStar className="group-hover:rotate-12 transition-transform duration-300" />
            </button>
          </div>

          {/* Contact info */}
          <div className="mt-16 grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { label: "Email Us", value: "hello@yourcompany.com", icon: FiEdit3 },
              { label: "Call Us", value: "+1 (555) 123-4567", icon: FiUsers },
              { label: "Chat Support", value: "24/7 Available", icon: FiZap }
            ].map((contact, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-12 h-12 bg-gradient-to-r from-[#00B8D9] to-[#FF7043] rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <contact.icon className="text-xl text-white" />
                </div>
                <div className="text-sm text-gray-500 mb-1">{contact.label}</div>
                <div className="text-gray-800 font-medium group-hover:text-[#00B8D9] transition-colors duration-300">{contact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .gradient-text-animated {
          background: linear-gradient(-45deg, #00B8D9, #FF7043, #6A1B9A, #1F3C88);
          background-size: 400% 400%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 8s ease infinite;
        }
        
        .glass-effect-strong {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(229, 231, 235, 0.3);
        }
        
        .card-hover {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 184, 217, 0.2);
        }
        
        @media (max-width: 768px) {
          .card-hover:hover {
            transform: translateY(-8px) scale(1.01);
          }
        }
        
        .btn-glow:hover {
          box-shadow: 0 10px 30px rgba(0, 184, 217, 0.3);
        }
        
        /* Scrollbar Styling */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(229, 231, 235, 0.3);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #00B8D9, #FF7043);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #FF7043, #6A1B9A);
        }
      `}</style>
    </div>
  );
};

export default Services;