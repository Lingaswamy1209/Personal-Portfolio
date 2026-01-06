import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      data-aos="fade-up"
      className="py-25 bg-gray-900 text-white px-6 md:px-20 "
    >
      <h2 className="text-4xl font-bold mb-6">Contact-Details</h2>
      <p className="text-gray-300 ">phone📞:91+8688359304</p>
      <br></br>
      <p className="text-gray-300">
        email-address📧: lingaswamybanoth09@gmail.com
      </p>
      <br></br>
      <p className="text-gray-300">location📍: Hyderbad ,Telangana, India</p>

      <div className="flex gap-6 text-2xl mt-6">
        <a
          href="https://github.com/Lingaswamy1209"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.instagram.com/b_lingaswamy/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition"
        >
          <FaInstagram />
        </a>

        <a
          href="https://x.com/TheLingaswamy"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-400 transition"
        >
          <FaTwitter />
        </a>

        <a
          href="https://www.linkedin.com/in/lingaswamy-banoth-482360282/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-400 text-2xl transition-transform duration-300 hover:-translate-y-1"
        >
          <FaLinkedin />
        </a>
      </div>
    </section>
  );
};

export default Contact;
