import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaDownload, FaStar, FaArrowLeft, FaCode } from "react-icons/fa";
import { motion } from "motion/react";
import useTitle from "../hooks/useTitle";

const GameDetails = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useTitle(game ? game.title : "Game Details");

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.id === id);
        setGame(found);
      });
  }, [id]);

  if (!game) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-400">
        Loading game details...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-cyan-400 hover:underline mb-6 text-sm font-semibold"
      >
        <FaArrowLeft /> Back to Home
      </Link>

      <div className="bg-[#121826] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-72 md:h-96 object-cover"
        />

        <div className="p-6 md:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-fuchsia-600/20 text-fuchsia-400 border border-fuchsia-500/30 text-xs font-bold uppercase">
                {game.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-3">
                {game.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 px-4 py-2 rounded-xl text-amber-300 font-bold text-lg">
              <FaStar /> {game.ratings} / 5.0
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <FaCode className="text-cyan-400" />
            <span>Developer: <strong className="text-white">{game.developer}</strong></span>
          </div>

          <p className="text-gray-300 leading-relaxed text-base">
            {game.description}
          </p>

          <a
            href={game.downloadLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition"
          >
            <FaDownload /> Install / Download Game
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default GameDetails;
