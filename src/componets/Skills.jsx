const Skills = () => {
  return (
    <section
      data-aos="zoom-in"
      id="skills "
      className="w-full bg-gray-100 dark:bg-gray-900 py-20 px-6 "
    >
      <div className="max-w-6xl mx-auto text-center mb-19">
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white hover:text-red-500 cursor-pointer">
          Skills
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-3">
          Technologies and tools I use to build modern frontend applications
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500 mb-4 ">
            Frameworks & Libraries
          </h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>React.js</li>
            <li>Next.js</li>
            <li>Redux</li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500 mb-4">
            Languages
          </h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>JavaScript (ES6+)</li>
            <li>Typescript</li>
            <li>Python</li>
            <li>HTML5 | CSS</li>
            <li>MongoDB</li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-500 mb-4">
            Styling-Tools & Platforms
          </h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>Tailwind CSS</li>
            <li>Bootstrap Css</li>
            <li>Git & GitHub</li>
            <li>VS Code</li>

            <li>REST APIs</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
