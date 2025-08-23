import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const techLogos = [
  { node: <SiReact size={24} />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs size={24} />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript size={24} />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss size={24} />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

const LogoloopImporting = () => {
  return (
    <div className="w-full py-8 dark:bg-gray-900">
      <LogoLoop
        logos={techLogos}
        speed={120}
        direction="left"
        logoHeight={48}
        gap={24}
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor="#151515"
        rounded="full"
        bgColor="#ffffff0e" // blue-600
        textColor="white"
        padding="10px 30px"
        showNames={true}
        namePosition="right"
        nameColor="white"
        ariaLabel="Technology partners"
      />
    </div>
  );
}

export default LogoloopImporting;