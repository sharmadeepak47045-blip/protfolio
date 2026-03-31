import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 py-10 text-white bg-[#0f0c29] border-t border-white/10">

      <div className="flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left - Name */}
        <div className="text-center md:text-left">
          <h1 className="text-xl font-semibold">Deepak Sharma</h1>
          <p className="text-white/60 text-sm mt-1">
            MERN Stack Developer
          </p>
        </div>

        {/* Center - Contact Info */}
        <div className="text-center space-y-2 text-sm">

          <div className="flex items-center justify-center gap-2">
            <FaEnvelope className="text-pink-500" />
            <span>sharmadeepak47045@gmail.com</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <FaPhone className="text-pink-500" />
            <span>+91 8544759470</span>
          </div>

        </div>

        {/* Right - Social */}
        <div className="flex gap-5 text-lg">
          <a href="#" className="hover:text-pink-500 transition">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-pink-500 transition">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-pink-500 transition">
            <FaInstagram />
          </a>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-white/50 text-sm mt-8 border-t border-white/10 pt-4">
        © {new Date().getFullYear()} Deepak Sharma. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;