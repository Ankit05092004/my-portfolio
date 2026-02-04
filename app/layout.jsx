import "./globals.css";
import { Roboto, Work_Sans } from "next/font/google";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const worksans = Work_Sans({
  variable: "--font-worksans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata = {
  title: {
    default: "Ankit Saha | Portfolio",
    template: "%s | Ankit Saha",
  },
  description:
    "Portfolio of Ankit Saha – Full Stack Developer, MERN & Next.js Enthusiast, Networking Professional.",
  icons: {
    icon: "/images/ankit.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${worksans.variable} antialiased`}>
        {/* HEADER */}
        <header className="w-full py-10 bg-gray-100 dark:bg-gray-900">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Hi, I’m Ankit Saha 👋
            </h1>

            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Full Stack Developer • MERN • Next.js • Networking Enthusiast
            </p>
          </div>
        </header>

        {/* ABOUT SECTION */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-semibold mb-4 text-gray-800 dark:text-white">
            About Me
          </h2>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            I am a passionate developer with hands-on experience in building
            full-stack web applications using the MERN stack and Next.js. Along
            with web development, I have a strong foundation in networking,
            cloud technologies, and system design.
          </p>

          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            I hold certifications in CCNP (Cisco), AWS Cloud Foundations, and
            Full Stack Development. I enjoy solving real-world problems, learning
            new technologies, and building clean, scalable applications.
          </p>

          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            Outside of tech, I actively play football and maintain a disciplined
            gym routine, which helps me stay focused and energetic.
          </p>
        </section>

        {/* CONTACT SECTION */}
        <section className="bg-gray-50 dark:bg-gray-800 py-10">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              Let’s Connect
            </h2>

            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="https://github.com/Ankit05092004"
                target="_blank"
                className="px-6 py-2 rounded bg-black text-white hover:opacity-80"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/ankit-saha-28916825a/"
                target="_blank"
                className="px-6 py-2 rounded bg-blue-600 text-white hover:opacity-80"
              >
                LinkedIn
              </a>

              <a
                href="mailto:ankitsaha.7221@gmail.com"
                className="px-6 py-2 rounded bg-green-600 text-white hover:opacity-80"
              >
                Email Me
              </a>
            </div>
          </div>
        </section>

        {/* PAGE CONTENT */}
        <main className="max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
