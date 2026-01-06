import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
      offset: 100
    });
  }, []);

  return (
    <div>
      <nav
        data-aos="zoom-in"
        data-aos-duration="800 "
        className="bg-slate-800 text-white cursor-pointer"
      >
        <div className="max-w-6xl mx-auto flex items-center  justify-between py-2">
          <h1 className="font-bold text-4xl text-blue-500 px-4 hover:text-red-500">
            Lingaswamy
          </h1>
          <ul className="flex gap-6 py-1.5 font-semibold px-3">
            <li className="text-amber-200 cursor-pointer hover:text-red-500">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="text-amber-200 cursor-pointer hover:text-red-500">
              <NavLink to="/contact">Contact</NavLink>
            </li>

            <li className="text-amber-200 cursor-pointer hover:text-red-500">
              {" "}
              <NavLink to="/about">About</NavLink>
            </li>
            <li className="text-amber-200 cursor-pointer hover:text-red-500">
              {" "}
              <NavLink to="/skills">Skills</NavLink>
            </li>
            <li className="text-amber-200 cursor-pointer hover:text-red-500">
              {" "}
              <NavLink to="/projects">Projects</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
