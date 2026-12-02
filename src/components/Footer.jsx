import { Link } from "react-router-dom";
import { FaGamepad, FaGithub, FaDiscord, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#080b10] border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-2xl font-extrabold mb-3">
            <FaGamepad className="text-fuchsia-500" />
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              GAMEHUB
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            An urban-themed indie game library built to discover, explore, and support passionate game developers around the world.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-sm">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li><Link to="/games" className="hover:text-cyan-400 transition">Explore Games</Link></li>
            <li><Link to="/my-profile" className="hover:text-cyan-400 transition">My Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-sm">
            Connect With Us
          </h4>
          <div className="flex gap-4 text-xl text-gray-400">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition"><FaGithub /></a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-fuchsia-400 transition"><FaDiscord /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition"><FaTwitter /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Gamehub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
