import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HeroSection = ({ img1, img2, img3, img4 }) => {
  const wrapperRef = useRef(null);
  const titleRef = useRef(null);
  const imagesRef = useRef([]);
  const loadCountRef = useRef(0);
  const [allLoaded, setAllLoaded] = useState(false);

  // Track image loading
  const handleImgLoad = () => {
    loadCountRef.current += 1;
    if (loadCountRef.current >= 4) {
      setAllLoaded(true);
    }
  };

  // Use Framer Motion's scroll utilities
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"]
  });

  // Transform scroll progress to animation values
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const titleFontSize = useTransform(scrollYProgress, [0, 1], [144, 60]); // 9xl to 6xl

  const image1X = useTransform(scrollYProgress, [0, 1], [0, window.innerWidth / 2 - 150]);
  const image1Y = useTransform(scrollYProgress, [0, 1], [0, window.innerHeight / 2 - 150]);
  
  const image2X = useTransform(scrollYProgress, [0, 1], [0, -window.innerWidth / 2 + 150]);
  const image2Y = useTransform(scrollYProgress, [0, 1], [0, window.innerHeight / 2 - 150]);
  
  const image3X = useTransform(scrollYProgress, [0, 1], [0, window.innerWidth / 2 - 150]);
  const image3Y = useTransform(scrollYProgress, [0, 1], [0, -window.innerHeight / 2 + 150]);
  
  const image4X = useTransform(scrollYProgress, [0, 1], [0, -window.innerWidth / 2 + 150]);
  const image4Y = useTransform(scrollYProgress, [0, 1], [0, -window.innerHeight / 2 + 150]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <section className="h-screen bg-[#000000] flex justify-center items-center w-full overflow-hidden">
        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="text-9xl text-center text-white font-semibold z-10 relative"
          style={{
            scale: titleScale,
            fontSize: titleFontSize
          }}
        >
          Grow with <span className="block">purpose</span>
        </motion.h1>

        {/* Images in corners */}
        <ul>
          {[
            { src: img1, x: image1X, y: image1Y },
            { src: img2, x: image2X, y: image2Y },
            { src: img3, x: image3X, y: image3Y },
            { src: img4, x: image4X, y: image4Y }
          ].map((image, i) => (
            <motion.li
              key={i}
              ref={(el) => (imagesRef.current[i] = el)}
              className="absolute w-[300px] h-[300px] overflow-hidden rounded-3xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]"
              style={{
                top: i === 0 || i === 1 ? 0 : "auto",
                bottom: i === 2 || i === 3 ? 0 : "auto",
                left: i === 0 || i === 2 ? 0 : "auto",
                right: i === 1 || i === 3 ? 0 : "auto",
                x: image.x,
                y: image.y
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={allLoaded ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <img
                src={image.src}
                alt=""
                className="w-full h-full object-cover"
                onLoad={handleImgLoad}
                onError={handleImgLoad}
              />
            </motion.li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default HeroSection;
