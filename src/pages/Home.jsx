import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import GameCard from "../components/GameCard";
import Newsletter from "../components/Newsletter";
import useTitle from "../hooks/useTitle";

const Home = () => {
  useTitle("Home");
  const [popularGames, setPopularGames] = useState([]);

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        const sorted = [...data]
          .sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings))
          .slice(0, 3);
        setPopularGames(sorted);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      <Banner />

      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400">
              Top Rated
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-1">
              Popular Games
            </h2>
          </div>
          <Link
            to="/games"
            className="text-cyan-400 hover:underline font-semibold text-sm"
          >
            Browse All Games →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;
