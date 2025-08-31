import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DotGrid from '../Animations/DotGrid';

const ScrollAnimationComponent = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imagesRef = useRef([]);
  
  // Sample image URLs - replace with your own images
  const images = [
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1553484771-cc0d9b8c2b33?w=400&h=400&fit=crop'
  ];

  // Use Framer Motion's scroll utilities
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Transform scroll progress to animation values
  const titleFontSize = useTransform(scrollYProgress, [0, 1], [144, 72]); // From 9xl to 6xl
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);

  return (
    <div className="relative">
      {/* Add some content before to enable scrolling */}
      <div className="h-screen bg-gray-100 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-gray-800">Scroll down to see the animation</h2>
      </div>
      
      <section 
        ref={sectionRef}
        className="h-screen relative bg-[#151515] flex flex-col justify-center items-center w-full overflow-hidden"
      >
        <div>
          <DotGrid/>
        </div>
        <div className="relative z-10">
          <div>
            <motion.h1 
              ref={titleRef}
              className="text-center text-white font-semibold leading-none"
              style={{ fontSize: titleFontSize }}
            >
              Grow with <span className="block">purpose</span>
            </motion.h1>
          </div>

          {/* Absolute images */}
          <ul className="absolute inset-0">
            {images.map((src, index) => {
              const positions = [
                'top-0 left-0',      // top-left
                'top-0 right-0',     // top-right
                'bottom-0 left-0',   // bottom-left
                'bottom-0 right-0'   // bottom-right
              ];
              
              return (
                <li key={index}>
                  <motion.div 
                    ref={el => imagesRef.current[index] = el}
                    className={`absolute ${positions[index]} w-[300px] h-[300px] overflow-hidden rounded-3xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]`}
                    style={{
                      opacity: imageOpacity,
                      scale: imageScale
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                  >
                    <img 
                      src={src} 
                      alt={`Image ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      
      {/* Add some content after to enable scrolling */}
      <div className="h-screen bg-gray-200 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-gray-700">Continue scrolling...</h2>
      </div>
    </div>
  );
};

export default ScrollAnimationComponent;