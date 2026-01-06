import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import profileImg from "../assets/img.jpg";

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
      offset: 100
    });
  }, []);

  return (
    <section
      data-aos="zoom-in"
      data-aos-duration="1200 "
      className="min-h-screen bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-30"
    >
      <div className="md:w-1/2 space-y-5">
        <h1 className="text-4xl md:text-5xl font-bold">
          Hello, I'm <br />
          <span className="text-blue-500">Banoth Lingaswamy</span>
        </h1>

        <p className="text-gray-300 hover:text:yellow-300 ">
          Frontend Developer experienced in building responsive and scalable web
          applications using HTML, CSS, JavaScript, React.js, and Tailwind CSS,
          with a strong focus on clean code and intuitive user experiences.
        </p>

        <div className="flex gap-4">
          <a
            href="/BANOTH_LINGASWAMY_Frontend.pdf "
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 px-6 py-2 rounded hover:bg-white hover:text-black cursor-pointer"
          >
            View Resume
          </a>
          <a
            href="/BANOTH_LINGASWAMY_Frontend.pdf"
            download
            className="bg-blue-600 px-6 py-2 rounded hover:bg-white hover:text-black cursor-pointer"
          >
            Download Resume
          </a>

          <a href="/projects" className="border px-6 py-2 rounded">
            <a href="#projects">View Projects</a>
          </a>
        </div>
      </div>

      <div data-aos="zoom-in" className="mt-10 md:mt-0">
        <div className="w-64 h-64 rounded-full bg-blue-500 flex items-center justify-center font-bold text-black cursor-pointer">
          <img
            src={profileImg}
            alt="profile"
            className=" w-full h-full object-cover rounded-full hover:bg-border-red-400 transition-transform duration-500 ease-in-out
               hover:-translate-y-4"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
