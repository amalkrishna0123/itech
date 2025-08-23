import { FiArrowUpRight } from "react-icons/fi";
import LogoloopImporting from "../Animations/LogoloopImporting";
import img1 from "../../assets/img1.jpg"
import img2 from "../../assets/img2.jpg"
import img3 from "../../assets/img3.jpg"
import img4 from "../../assets/img4.jpg"
import HeroSection from "../ScrollAnimation.jsx/HeroSection";
import CircularGallery from "../ScrollAnimation.jsx/CircularGallery";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Beams from "../Animations/Beams";
import DigitalMarketingPage from "./DigitalMarketingPage";
import Footer from "../Footer/Footer";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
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

  return (
    <div className="flex flex-col justify-center items-center overflow-hidden">
      {/* Home Banner */}
      <section className="h-screen bg-[#151515] flex flex-col justify-center items-center w-full relative">
        {/* <div className="absolute hidden inset-0 w-full h-full z-10">
          <Aurora
            colorStops={["#043a66", "#FF94B4", "#59dbff"]}
            blend={0.5}
            amplitude={1.0}
            speed={0.5}
          />
        </div> */}
        <div className="absolute z-20 top-0 bottom-0 left-0 right-0 backdrop-blur-sm"></div>
        {/* Content */}
        <div className="relative z-30 md:flex md:justify-between w-full items-end gap-5 lg:px-20">
          <div className="flex flex-col gap-5">
            <div className="text-[#ffffffea] text-9xl font-semibold mb-6">
              Defending <span className="block">the Digital</span>
            </div>
            <div>
              <button className="bg-[#ffffff0f] text-[#ffffffea] pl-10 pr-14 py-3 backdrop-blur-3xl rounded-full border border-[#ffffff1b] relative flex items-center shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] cursor-pointer hover:bg-[#ffffff20] hover:border-[#59dbff40] hover:shadow-[0_0_20px_rgba(89,219,255,0.3)] hover:scale-105 transition-all duration-500 group">
                Discover More
                <span className="absolute right-2 p-2 rounded-full bg-[#fff] text-[#043a66] text-lg border border-[#59dbff] group-hover:bg-[#59dbff] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 transition-all duration-300">
                  <FiArrowUpRight />
                </span>
              </button>
            </div>
          </div>
          <div className="text-[#ffffffea] flex flex-col">
            <div className="flex items-center gap-5">
              <div className="text-9xl font-semibold">On</div>
              <p>
                Lorem ipsum dolor sit amet consectetur{" "}
                <span className="block">
                  {" "}
                  elit. A est adipisicing veritatis eligendi
                </span>
                recusandae nisi sit cupiditate sunt ut
              </p>
            </div>
            <div className="text-9xl font-semibold">the Dot</div>
          </div>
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

      {/* About Section - 1 */}
      <section className="h-screen bg-[#000000] flex flex-col justify-center items-center w-full">
        <div className="h-full w-full">
          <div className="max-w-[1200px] overflow-hidden mb-20 mx-auto bg-[#ffffff0e] border border-[#ffffff15] h-[500px] w-full relative rounded-3xl px-10 md:grid md:grid-cols-2 items-center shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
            {/* Left Text */}
            <div className="text-white text-6xl font-semibold">
              Empower anything
              <span className="block">to transact on-chain</span>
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
                    <div
                      key={i}
                      className="px-5 py-3 bg-[#ffffff52] rounded-3xl border border-[#ffffff15] 
              shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),
              0px_0px_0px_1px_rgba(25,28,33,0.08)] gap-5 flex items-center"
                    >
                      {/* Icon */}
                      <div className="flex items-center justify-center bg-[#ffffff84] rounded-2xl w-[20%] h-[100px] text-black text-3xl font-bold">
                        ⚡
                      </div>

                      {/* Text */}
                      <div className="text-white w-[80%]">
                        <div className="text-sm text-green-300">
                          {item.title}
                        </div>
                        <div>{item.desc}</div>
                        <div className="text-sm text-gray-300">{item.sub}</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Logo Loop */}
          <LogoloopImporting />
        </div>
      </section>

      {/* About Section - 2 */}
      <section className="relative bg-[#000000] flex flex-col justify-center items-center w-full">
        <HeroSection img1={img1} img2={img2} img3={img3} img4={img4} />
      </section>

      {/* About Section - 3 */}
      <section className="h-screen bg-[#000000] text-[#aaaaaa2f] flex flex-col justify-center items-center w-full">
        <div></div>
      </section>

      {/* About Section - 4 */}
      <section className="h-[300px] bg-[#151515] flex flex-col justify-center items-center w-full"></section>

      {/* Services Section */}
      <section
        id="services"
        className="h-screen bg-[#000000] flex flex-col justify-center items-center w-full relative"
      >
        <div>
          <h1 className="text-white text-9xl font-semibold">Our Services</h1>
        </div>
        <div className="relative w-full h-full">
          <CircularGallery
            bend={-3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
            scrollSpeed={1}
          />
        </div>
      </section>

      <section className="h-screen bg-[#000000] flex flex-col justify-center items-center w-full"></section>

      <section className="h-screen bg-[#000000] flex flex-col justify-center items-center w-full"></section>

      {/* Why Choose us */}
      <section className="min-h-screen bg-[#000000] flex flex-col justify-center items-center pt-32 w-full">
        <DigitalMarketingPage/>
      </section>

      <section className="bg-[#000000] flex flex-col justify-center items-center pt-32 w-full">
          <div className="grid md:grid-cols-3 max-w-[1200px] mx-auto gap-5 lg:gap-10">
            <div className="text-white">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio error consequatur quis voluptatibus fugit unde.</div>
            <div className="h-[500px] w-full bg-[#ffffff04] shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border border-[#ffffff1b] rounded-3xl overflow-hidden"></div>
            <div>
              <div className="text-white flex flex-col gap-5 justify-end h-full">
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo sunt iure, nobis aspernatur corrupti temporibus.</p>
                <div>
                  <button className="bg-[#ffffff24] text-white pl-10 pr-14 py-3 backdrop-blur-3xl rounded-full border border-[#ffffff1b] relative flex items-center shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] cursor-pointer hover:bg-[#ffffff20] hover:border-[#59dbff40] hover:shadow-[0_0_20px_rgba(89,219,255,0.3)] hover:scale-105 transition-all duration-500 group">Book A Demo<span></span></button>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Contact Section */}
      <section className="pt-32 h-full bg-[#000000] flex flex-col justify-center items-center w-full">
        <div className="w-full px-2">
            <Footer/>      
        </div>
      </section>
    </div>
  );
}

export default Home
