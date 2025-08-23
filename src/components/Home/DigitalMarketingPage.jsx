import React, { useState, useRef, useEffect } from 'react';

const DigitalMarketingPage = () => {
  const [activeVideo, setActiveVideo] = useState(0);
  
  const videos = [
    {
      title: "Social Media Strategy",
      src: ""
    },
    {
      title: "Content Marketing",
      src: ""
    },
    {
      title: "SEO Optimization",
      src: ""
    },
    {
      title: "Data Analytics",
      src: ""
    }
  ];

  const stats = [
    { number: "30+", label: "Happy Clients" },
    { number: "15+", label: "Your Growth Partner" },
    { number: "35+", label: "Happy Clients" },
    { number: "18+", label: "Your Growth Partner" }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-7xl font-bold text-[#fff] mb-6">Why Choose Us</h1>
          <p className="text-lg text-white max-w-3xl mx-auto">
            Our mission is to drive progress and enhance the lives of our customers by delivering superior
            products and services that exceed.
          </p>
        </div>
        
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 lg:mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center transform transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-lg font-medium text-gray-700">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Video Section */}
        <div className="flex flex-wrap gap-5 max-w-[1400px] justify-center items-center mx-auto mb-10 lg:mb-20">
            {videos.map((video)=>(
                <div className="min-w-[300px] h-[400px] rounded-3xl border backdrop-blur-2xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#ffffff0e] bg-[#ffffff14]">

                </div>
            ))}
        </div>
        
        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Grow Your Business?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Let us help you achieve your digital marketing goals with our proven strategies and innovative approach.
          </p>
          <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-full hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default DigitalMarketingPage;