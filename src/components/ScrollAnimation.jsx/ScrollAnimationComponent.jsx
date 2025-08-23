import React, { useEffect, useRef } from 'react';

// GSAP will be loaded from CDN
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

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

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const imageElements = imagesRef.current;

    // Set initial states for images
    gsap.set(imageElements, {
      opacity: 0,
      scale: 0,
      transformOrigin: "center center"
    });

    // Create timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=200%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          
          // After first 20% of scroll (first second equivalent), animate images
          if (progress > 0.2) {
            const imageProgress = (progress - 0.2) / 0.4; // Normalize for image animation
            
            imageElements.forEach((img, index) => {
              gsap.to(img, {
                opacity: Math.min(1, imageProgress * 2),
                scale: Math.min(1, imageProgress * 2),
                x: index === 0 || index === 2 ? `${(1 - imageProgress) * (index === 0 ? -200 : -200)}px` : 
                   index === 1 || index === 3 ? `${(1 - imageProgress) * (index === 1 ? 200 : 200)}px` : 0,
                y: index === 0 || index === 1 ? `${(1 - imageProgress) * (index === 0 ? -200 : -200)}px` : 
                   index === 2 || index === 3 ? `${(1 - imageProgress) * (index === 2 ? 200 : 200)}px` : 0,
                duration: 0.3,
                ease: "power3.out"
              });
            });
          }
          
          // Animate title size throughout the scroll
          const fontSize = 144 - (progress * 72); // From 9xl (144px) to 6xl (72px)
          title.style.fontSize = `${fontSize}px`;
        }
      }
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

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
            <h1 
              ref={titleRef}
              className="text-center text-white font-semibold leading-none"
              style={{ fontSize: '144px' }}
            >
              Grow with <span className="block">purpose</span>
            </h1>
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
                  <div 
                    ref={el => imagesRef.current[index] = el}
                    className={`absolute ${positions[index]} w-[300px] h-[300px] overflow-hidden rounded-3xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]`}
                  >
                    <img 
                      src={src} 
                      alt={`Image ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </div>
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