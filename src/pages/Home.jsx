import profile_com from "../assets/profile_com.jpeg";

const Home = () => {
  return (
    <div id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6 text-white bg-[radial-gradient(circle_at_center,_#ff0080_0%,_#0f0c29_70%)]">

      {/* Image */}
      <img
        src={profile_com}
        alt="profile"
        className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-pink-500 shadow-lg"
      />

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
        <span className="text-pink-500">I'm Deepak Sharma,</span><br />
        <span className="text-white/90">MERN Stack Developer</span>
      </h1>

      {/* Paragraph */}
      <p className="mt-4 max-w-xl text-white/70 text-sm md:text-base">
        I'm a passionate MERN Stack Developer from India, building full-stack web applications using MongoDB, Express, React, and Node.js with modern and responsive UI.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">

        <a href="#contact">
          <button className="bg-pink-500 hover:bg-pink-600 px-6 py-2 rounded-full font-medium transition">
            Connect with me
          </button>
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-pink-500 text-pink-500 px-6 py-2 rounded-full hover:bg-pink-500 hover:text-white transition"
        >
          My Resume
        </a>

      </div>
    </div>
  );
};

export default Home;