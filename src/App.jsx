import { Route, Routes } from "react-router-dom";

import About from "./componets/About";
import Contact from "./componets/Contact";
import Footer from "./componets/Footer";
import Hero from "./componets/Hero";
import Navbar from "./componets/Navbar";
import Projects from "./componets/Projects";
import Skills from "./componets/Skills";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
            </>
          }
        />

        <Route path="/skills" element={<Skills />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center text-2xl">
              Page Not Found
            </div>
          }
        />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
