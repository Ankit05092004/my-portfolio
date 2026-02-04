import Image from "next/image";
import DarkModeToggle from "@/components/DarkModeToggle";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaAws,
} from "react-icons/fa";
import { SiMongodb, SiNextdotjs, SiCisco } from "react-icons/si";

export default function Page() {
  return (
    <section
      className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      {/* DARK MODE BUTTON */}
      <div className="absolute top-6 right-6">
        <DarkModeToggle />
      </div>

      {/* HERO SECTION */}
      <div className="flex flex-col items-center justify-center text-center px-6 pt-28">
        <Image
          src="https://avatars.githubusercontent.com/Ankit05092004"
          width={170}
          height={170}
          alt="Ankit Saha"
          className="rounded-full border-4 border-gray-300 dark:border-gray-600"
          priority
        />

        <h1 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
          Ankit Saha
        </h1>

        <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
          📍 Kolkata, India · 🎓 B.Tech in Computer Science & Engineering (VIT)
        </p>

       

        <p className="mt-6 max-w-2xl text-gray-700 dark:text-gray-400 leading-relaxed">
          Passionate about building scalable web applications with modern
          technologies. Strong foundation in networking, cloud computing, and
          full-stack development.
        </p>
      </div>

      {/* SKILLS SECTION */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold text-center text-gray-800 dark:text-white mb-12">
          Skills & Technologies
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-center">
          <Skill icon={<FaHtml5 />} name="HTML5" />
          <Skill icon={<FaCss3Alt />} name="CSS3" />
          <Skill icon={<FaJs />} name="JavaScript" />
          <Skill icon={<FaReact />} name="React" />
          <Skill icon={<SiNextdotjs />} name="Next.js" />
          <Skill icon={<FaNodeJs />} name="Node.js" />
          <Skill icon={<SiMongodb />} name="MongoDB" />
          <Skill icon={<FaAws />} name="AWS" />
          <Skill icon={<SiCisco />} name="Networking (CCNP)" />
        </div>
      </div>
    </section>
  );
}

/* SKILL CARD */
function Skill({ icon, name }) {
  return (
    <div className="flex flex-col items-center p-6 rounded-xl bg-gray-100 dark:bg-gray-800 hover:scale-105 transition">
      <div className="text-4xl text-blue-600 dark:text-blue-400 mb-3">
        {icon}
      </div>
      <p className="text-gray-800 dark:text-gray-200 font-medium">
        {name}
      </p>
    </div>
  );
}
