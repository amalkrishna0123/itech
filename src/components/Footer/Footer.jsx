import React from 'react'
import { 
  FiHome,
  FiInfo,
  FiSettings,
  FiPhone,
  FiMail,
  FiUser,
  FiGlobe,
  FiInstagram,
  FiTrendingUp,
  FiShare,
  FiMapPin,
  FiClock
} from 'react-icons/fi'
import CircularText from '../ScrollAnimation.jsx/CircularText'


const Footer = () => {
  const navigationItems = [
    { name: 'Home', icon: FiHome },
    { name: 'About', icon: FiInfo },
    { name: 'Services', icon: FiSettings },
    { name: 'Contact', icon: FiPhone }
  ]

  const services = [
    { name: 'Social Media Marketing', icon: FiShare },
    { name: 'Ad Boosting & Campaigns', icon: FiTrendingUp },
    { name: 'Content Creation', icon: FiUser },
    { name: 'Influencer Marketing', icon: FiUser },
    { name: 'Analytics & Reporting', icon: FiGlobe }
  ]

  const socialLinks = [
    { name: 'Instagram', icon: FiInstagram, color: 'hover:text-pink-400' },
    { name: 'WhatsApp', icon: FiPhone, color: 'hover:text-green-400' },
    { name: 'LinkedIn', icon: FiGlobe, color: 'hover:text-blue-400' },
    { name: 'Facebook', icon: FiShare, color: 'hover:text-blue-600' }
  ]

  return (
    <div>
      <section className="pb-16 h-full flex flex-col justify-center items-center w-full">
        <div className="w-full px-6 max-w-[1400px] mx-auto">
          {/* Header Section */}
          <div className="md:flex grid grid-cols-1 place-content-start md:justify-between items-center w-full mb-16">
            <div className="text-6xl md:text-7xl text-white font-semibold">Let's Connect with us</div>
            <div className="flex mt-5 md:mt-0 mr-auto md:mr-0 justify-start md:justify-end">
              <CircularText
                text="ITECHDIGISERVICES"
                onHover="speedUp"
                spinDuration={20}
                className="custom-class"
              />
            </div>
          </div>

          {/* Content Grid */}
          <div className="text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Logo and Company Info */}
            <div className="space-y-6">
              <div className="text-2xl font-bold text-white mb-4">
                Itech DigiServices
              </div>
              
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-3 group cursor-pointer">
                  <FiMapPin className="w-5 h-5 mt-1 flex-shrink-0 group-hover:text-[#00B8D9] transition-colors duration-300" />
                  <span className="text-sm group-hover:text-white transition-colors duration-300">
                    123 Tech Street,<br />
                    Digital City, DC 12345
                  </span>
                </div>
                
                <div className="flex items-center gap-3 group cursor-pointer hover:scale-105 transition-transform duration-300">
                  <FiMail className="w-5 h-5 group-hover:text-[#00B8D9] transition-colors duration-300" />
                  <span className="text-sm group-hover:text-white transition-colors duration-300">
                    info@itechdigiservices.com
                  </span>
                </div>
                
                <div className="flex items-center gap-3 group cursor-pointer hover:scale-105 transition-transform duration-300">
                  <FiPhone className="w-5 h-5 group-hover:text-[#00B8D9] transition-colors duration-300" />
                  <span className="text-sm group-hover:text-white transition-colors duration-300">
                    +1 (555) 123-4567
                  </span>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 pt-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon
                  return (
                    <div
                      key={index}
                      className={`p-3 bg-white/10 backdrop-blur-lg rounded-full cursor-pointer hover:scale-110 transition-all duration-300 ${social.color} hover:bg-white/20 border border-white/20`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-6 text-white">Quick Links</h3>
              <div className="space-y-3">
                {navigationItems.map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 cursor-pointer group hover:scale-105 transition-all duration-300"
                    >
                      <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-[#00B8D9] transition-colors duration-300" />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                        {item.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-6 text-white">Our Services</h3>
              <div className="space-y-3">
                {services.map((service, index) => {
                  const IconComponent = service.icon
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 cursor-pointer group hover:scale-105 transition-all duration-300"
                    >
                      <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-[#FF7043] transition-colors duration-300" />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                        {service.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Newsletter/CTA */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-6 text-white">Stay Updated</h3>
              <p className="text-gray-300 text-sm mb-4">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
              
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-lg text-white rounded-xl border border-white/20 focus:border-[#00B8D9] focus:outline-none transition-colors duration-300 text-sm"
                />
                <button className="w-full bg-gradient-to-r from-[#00B8D9] to-[#1F3C88] hover:from-[#FF7043] hover:to-[#6A1B9A] text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 text-sm">
                  Subscribe Now
                </button>
              </div>

              <div className="pt-4 space-y-2">
                <div className="text-xs text-gray-400">
                  Office Hours:
                </div>
                <div className="text-xs text-gray-300">
                  Mon - Fri: 9:00 AM - 6:00 PM<br />
                  Sat: 10:00 AM - 4:00 PM
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © 2025 Itech DigiServices. All rights reserved.
              </div>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-105 transform">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-105 transform">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-105 transform">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Footer