
const Services = () => {
  return (
<div id="services" className="px-6 md:px-16 py-16 text-white bg-[radial-gradient(circle_at_center,_#ff0080_0%,_#0f0c29_70%)]">

  <h1 className="text-3xl md:text-5xl font-bold text-center mb-12">
      My Services
  </h1>

  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">Frontend Development</h2>
      <p className="text-white/70 mt-2">
        Building responsive and user-friendly UI using React and Tailwind CSS.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">Backend Development</h2>
      <p className="text-white/70 mt-2">
        Creating REST APIs using Node.js and Express.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">Full Stack Projects</h2>
      <p className="text-white/70 mt-2">
        Developing complete MERN stack applications as learning projects.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">API Integration</h2>
      <p className="text-white/70 mt-2">
        Integrating third-party APIs into web applications.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">UI Optimization</h2>
      <p className="text-white/70 mt-2">
        Improving UI performance and responsiveness.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-105 hover:bg-white/20 transition duration-300">
      <h2 className="text-xl font-semibold">Learning & Growth</h2>
      <p className="text-white/70 mt-2">
        Continuously learning new technologies and improving development skills.
      </p>
    </div>

  </div>
</div>

  )
}

export default Services