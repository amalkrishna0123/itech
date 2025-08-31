import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const TextReveal = () => {

  const content = "About Us Itech Digi Services is a global digital marketing agency with over 15 years of proven experience in delivering innovative, data-driven, and results-oriented marketing solutions. Since our inception, we've partnered with businesses of all sizes across the world — helping them grow their online presence, connect with their target audience, and achieve measurable success. With a team of passionate digital experts, we blend creativity, strategy, and the latest technology to craft impactful campaigns tailored to each client’s unique needs. From brand awareness to lead generation, we are committed to driving real business results in every project we take on.";
  const words = content.split(' ');
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.2"]
  });

  // Create staggered opacity and y-position transforms
  const opacityRange = words.map((_, i) => useTransform(
    scrollYProgress,
    [i / words.length, (i + 1) / words.length],
    [0.4, 1]
  ));

  const yRange = words.map((_, i) => useTransform(
    scrollYProgress,
    [i / words.length, (i + 1) / words.length],
    [20, 0]
  ));
  return (
    <section ref={sectionRef} className='mb-16'>
      <div className='max-w-[1200px] mx-auto px-2 flex flex-col justify-center items-center'>
        <div className='text-justify text-[18px] md:text-[28px] leading-normal text-[#06362E]'>
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block transition-all duration-700"
              style={{
                opacity: opacityRange[i],
                y: yRange[i],
                willChange: 'opacity, transform'
              }}
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TextReveal