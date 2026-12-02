import { Link } from "react-router-dom";
import useTitle from "../hooks/useTitle";

const NotFound = () => {
  useTitle("404 Not Found");

  return (
    <div className="min-h-screen bg-[#0b0e14] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <h1 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold text-white">
        Level Not Found
      </h2>
      <p className="text-gray-400 max-w-md">
        The route you are looking for doesn&apos;t exist or has been moved to another server.
      </p>
      <Link
        to="/"
        className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition"
      >
        Respawn at Home
      </Link>
    </div>
  );
};

export default NotFound;
