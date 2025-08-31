import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  useEffect(() => {
    if (!allLoaded) return;

    // Timeline with pinning
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: "top top",
        end: "+=150%", // scroll distance
        scrub: true,
        pin: true,     // fixed position while animating
      },
    });

    tl.to(
      imagesRef.current,
      {
        x: (i) =>
          i === 0 ? window.innerWidth / 2 - 150 :
          i === 1 ? -window.innerWidth / 2 + 150 :
          i === 2 ? window.innerWidth / 2 - 150 :
          -window.innerWidth / 2 + 150,
        y: (i) =>
          i === 0 ? window.innerHeight / 2 - 150 :
          i === 1 ? window.innerHeight / 2 - 150 :
          -window.innerHeight / 2 + 150,
        ease: "power3.out",
        stagger: 0.2,
      },
      0
    ).to(titleRef.current, { fontSize: "3.75rem", ease: "power2.out" }, 0);

    return () => {
      // ✅ Explicit cleanup to avoid NotFoundError
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill(true);
      }
      tl.kill();
      ScrollTrigger.refresh();
    };
  }, [allLoaded]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <section className="h-screen bg-[#FCF8DD] flex justify-center items-center w-full overflow-hidden">
        {/* Title */}
        <h1
          ref={titleRef}
          className="text-9xl text-center font-semibold z-10 relative bg-gradient-to-r from-[#00B8D9] via-[#1F3C88] to-[#FF7043] bg-clip-text text-transparent"
        >
          Grow with <span className="block">purpose</span>
        </h1>

        {/* Images in corners */}
        <ul>
          {[img1, img2, img3, img4].map((src, i) => (
            <li
              key={i}
              ref={(el) => (imagesRef.current[i] = el)}
              className="absolute w-[100px] h-[100px] sm:w-[300px] sm:h-[300px] overflow-hidden rounded-3xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]"
              style={{
                top: i === 0 || i === 1 ? 0 : "auto",
                bottom: i === 2 || i === 3 ? 0 : "auto",
                left: i === 0 || i === 2 ? 0 : "auto",
                right: i === 1 || i === 3 ? 0 : "auto",
              }}
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover"
                onLoad={handleImgLoad}
                onError={handleImgLoad}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default HeroSection;
