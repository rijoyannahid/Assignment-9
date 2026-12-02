import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FaStar } from "react-icons/fa";

const GameCard = ({ game }) => {
  const { id, title, coverPhoto, category, ratings, developer } = game;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="bg-[#121826] border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:border-cyan-400/60 transition flex flex-col"
    >
      <Link to={`/games/${id}`} className="flex-1 flex flex-col">
        <div className="relative h-52 overflow-hidden">
          <img
            src={coverPhoto}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold uppercase rounded-full bg-black/70 text-cyan-300 border border-cyan-400/30">
            {category}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 text-xs font-bold rounded-full bg-amber-500/90 text-black flex items-center gap-1">
            <FaStar /> {ratings}
          </span>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
            <p className="text-xs text-gray-400">By {developer}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-sm text-cyan-400 font-semibold">
            <span>View Details</span>
            <span>→</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default GameCard;
