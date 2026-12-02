import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import useTitle from "../hooks/useTitle";

const AllGames = () => {
  useTitle("All Games");
  const [games, setGames] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => setGames(data));
  }, []);

  const categories = ["All", ...new Set(games.map((g) => g.category))];
  const filteredGames =
    selectedCategory === "All"
      ? games
      : games.filter((g) => g.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Explore Indie Library
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Discover all games curated on Gamehub
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-cyan-500 text-black"
                  : "bg-[#121826] text-gray-300 border border-white/10 hover:border-cyan-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default AllGames;
