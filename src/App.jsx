import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { useState } from "react";
import heroImg from "./assets/hero.png";
import cvFile from "./assets/Abdul-Rehman-CV.pdf";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center px-8 py-5 border-b border-gray-800"
      >
        <h1 className="text-xl font-bold text-blue-400">Abdul Rehman</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-sm">
          <a href="#home" className="hover:text-blue-400">
            Home
          </a>
          <a href="#about" className="hover:text-blue-400">
            About
          </a>
          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </motion.nav>
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-6 bg-gray-900 border-b border-gray-800">
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="text-center py-24 px-6">
        <img
          src={heroImg}
          alt="hero"
          className="w-40 h-40 mx-auto rounded-full mb-6 border-4 border-blue-500 object-cover"
        />
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Hi, I'm{" "}
          <span className="text-blue-400">
            <TypeAnimation
              sequence={[
                "React Developer",
                1500,
                "Frontend Developer",
                1500,
                "Software Engineer",
                1500,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </span>{" "}
          👋
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-4 text-lg"
        >
          I build modern, fast and responsive web applications
        </motion.p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-full"
          >
            View My Work
          </motion.button>

          <a
            href={cvFile}
            download
            className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-full font-semibold"
          >
            Download CV 📄
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-8 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center">My Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://via.placeholder.com/400x200"
              alt="project"
              className="w-full h-40 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold">Todo App</h3>
              <p className="text-gray-400 mt-2">
                React + Firebase task management app
              </p>

              <div className="flex gap-3 mt-4">
                <a href="#" className="px-3 py-1 bg-blue-500 rounded text-sm">
                  Live
                </a>

                <a href="#" className="px-3 py-1 bg-gray-700 rounded text-sm">
                  Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://via.placeholder.com/400x200"
              alt="project"
              className="w-full h-40 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold">Portfolio Website</h3>
              <p className="text-gray-400 mt-2">
                Modern responsive developer portfolio
              </p>

              <div className="flex gap-3 mt-4">
                <a href="#" className="px-3 py-1 bg-blue-500 rounded text-sm">
                  Live
                </a>

                <a href="#" className="px-3 py-1 bg-gray-700 rounded text-sm">
                  Code
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://via.placeholder.com/400x200"
              alt="project"
              className="w-full h-40 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold">Chat App</h3>
              <p className="text-gray-400 mt-2">
                Real-time messaging application
              </p>

              <div className="flex gap-3 mt-4">
                <a href="#" className="px-3 py-1 bg-blue-500 rounded text-sm">
                  Live
                </a>

                <a href="#" className="px-3 py-1 bg-gray-700 rounded text-sm">
                  Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 py-20 bg-gray-900">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-6 text-center"
        >
          About Me
        </motion.h2>

        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg leading-7"
          >
            I am a Software Engineering student passionate about building modern
            web applications using React, Node.js and Firebase. I enjoy solving
            real-world problems and continuously improving my skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <span className="px-4 py-2 bg-blue-500 rounded-full text-sm">
              React
            </span>
            <span className="px-4 py-2 bg-blue-500 rounded-full text-sm">
              Node.js
            </span>
            <span className="px-4 py-2 bg-blue-500 rounded-full text-sm">
              Firebase
            </span>
            <span className="px-4 py-2 bg-blue-500 rounded-full text-sm">
              Tailwind
            </span>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-20 bg-gray-900">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-10 text-center"
        >
          Contact Me
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="p-3 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 py-3 rounded font-semibold"
          >
            Send Message
          </button>
        </motion.form>
      </section>
    </div>
  );
}
