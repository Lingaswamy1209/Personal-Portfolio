const About = () => {
  return (
    <section
      id="about"
      data-aos="fade-up"
      className="py-20 bg-slate-800 text-white px-6 md:px-20"
    >
      <h2 className="text-4xl font-bold mb-6 text-blue-400">About Me</h2>

      <p className="text-gray-300 mb-6 leading-relaxed max-w-4xl">
        I am {""}
        <span className="text-white font-medium">
          2025 Information Technology graduate
        </span>{" "}
        with a strong passion for frontend development and modern web
        technologies. I enjoy building responsive, user-friendly web
        applications and converting UI/UX designs into clean, reusable code. I
        am highly motivated to grow as a frontend developer while contributing
        to real-world projects and collaborative teams.
      </p>

      <h3 className="text-2xl font-semibold text-blue-400 mb-2">Education</h3>
      <ul className="text-gray-300 space-y-2">
        <li>
          <span className="text-white font-medium">
            B.E – Information Technology
          </span>{" "}
          | Matrusri Engineering College, Hyderabad
          <br />
          <span className="text-sm text-gray-400">
            2022 – 2025 · CGPA: 7.71
          </span>
        </li>
        <li>
          <span className="text-white font-medium">
            Diploma – Civil Engineering
          </span>
          | S.S. Government Polytechnic, Zaheerabad
          <br />
          <span className="text-sm text-gray-400">2019 – 2022 · CGPA: 8.7</span>
        </li>

        <li>
          <span className="text-white font-medium">School</span>
          | Government High School, Bhongir
          <br />
          <span className="text-sm text-gray-400">2018 – 2019 CGPA: 8.7</span>
        </li>
      </ul>

      <h3 className="text-2xl font-semibold text-blue-400 mt-8 mb-2">
        Highlights
      </h3>
      <ul className="list-disc list-inside text-gray-300 space-y-2">
        <li>Completed a Web Development Internship at Internpe.</li>
        <li>
          Worked on real-world projects including an E-Commerce website using
          React.js.
        </li>
        <li>
          Built an IoT-based Air Quality Monitoring System using Raspberry Pi
          and Python.
        </li>
      </ul>
    </section>
  );
};

export default About;
