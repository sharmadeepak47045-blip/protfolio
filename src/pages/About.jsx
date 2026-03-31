import profile_com from "../assets/profile_com.jpeg";

const About = () => {
    return (
        <div
            id="about"
            className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 text-white bg-[radial-gradient(circle_at_center,_#ff0080_0%,_#0f0c29_70%)]"
        >
            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-center mb-12">
                About me
            </h1>

            <div className="grid md:grid-cols-2 gap-12 items-center"> 

                {/* Image */}
                <div>
                    <img
                        src={profile_com}
                        alt="profile"
                        className="w-full max-w-md mx-auto rounded-lg object-cover shadow-xl"
                    />
                </div>

                {/* Content */}
                <div>
                    <p className="text-white/70 leading-7">
                        I am a self-motivated MERN Stack Developer fresher, building modern
                        and responsive web applications using React, Node.js, and MongoDB.
                        I enjoy solving problems and continuously learning new technologies.
                    </p>

                    {/* Cards */}
                    <div className="grid sm:grid-cols-3 gap-6 mt-8">

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center hover:scale-105 transition">
                            <h2 className="font-semibold text-lg">Languages</h2>
                            <p className="text-sm text-white/70 mt-2">
                                MERN Stack (MongoDB, Express, React, Node.js)
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center hover:scale-105 transition">
                            <h2 className="font-semibold text-lg">Education</h2>
                            <p className="text-sm text-white/70 mt-2">
                                Bachelor of Business Administration (BBA)
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center hover:scale-105 transition">
                            <h2 className="font-semibold text-lg">Projects</h2>
                            <p className="text-sm text-white/70 mt-2">
                                Created MERN stack projects as part of my learning journey
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center hover:scale-105 transition">
                            <h2 className="font-semibold text-lg">Internship</h2>
                            <p className="text-sm text-white/70 mt-2">
                                6 Months Internship (MERN Stack)
                            </p>
                        </div>

                    </div>

                    {/* Tools */}
                    <div className="mt-10">
                        <h3 className="font-semibold mb-4">Tools I use</h3>

                        <div className="flex gap-4 flex-wrap">
                            <div className="bg-white/10 p-3 rounded-lg">VS</div>
                            <div className="bg-white/10 p-3 rounded-lg">Firebase</div>
                            <div className="bg-white/10 p-3 rounded-lg">MongoDB Compass</div>
                            <div className="bg-white/10 p-3 rounded-lg">Postman</div>
                            <div className="bg-white/10 p-3 rounded-lg">Git</div>
                            <div className="bg-white/10 p-3 rounded-lg">GitHub</div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;