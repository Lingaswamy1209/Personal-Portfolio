import ecommerceImg from "../assets/E-commerce.png";
import newsImg from "../assets/News.png";
import realstateImg from "../assets/real-state.png";
import weatherImg from "../assets/weather.png";

const projectsData = [
  {
    id: 1,
    title: "Weather App",
    image: weatherImg,
    description: "Real-time weather application using API's.",
    tech: "React, CSS"
  },
  {
    id: 2,
    title: "E-commerce",
    image: ecommerceImg,
    description: "E-comerce website with cart functionality.",
    tech: "React, CSS"
  },
  {
    id: 3,
    title: "News Website",
    image: newsImg,
    description: "News Website using API's",
    tech: "Reactjs, bootstrap-CSS"
  },
  {
    id: 4,
    title: "Real-state Website",
    image: realstateImg,
    description: "Real-state website for business development.",
    tech: "Reactjs, Tailwind-css, AOS animation"
  }
];

const Projects = () => {
  return (
    <section
      id="projects"
      data-aos="fade-up"
      className="py-20 bg-gray-800 text-white px-6 md:px-20"
    >
      <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <div
            key={project.id}
            data-aos="zoom-in"
            className="bg-gray-900 p-6 rounded 
                       transition-all duration-500 
                       hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="h-40 mb-4 overflow-hidden rounded">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover 
                           transition-transform duration-500 
                           hover:scale-105"
              />
            </div>

            <h3 className="text-xl font-semibold">{project.title}</h3>

            <p className="text-gray-400 text-sm mt-2">{project.description}</p>

            <p className="text-sm text-blue-400 mt-2">{project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
