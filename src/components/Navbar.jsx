import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { FaGamepad, FaBars, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully!");
        navigate("/");
      })
      .catch((err) => toast.error(err.message));
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1"
      : "text-gray-300 hover:text-cyan-400 transition";

  return (
    <header className="sticky top-0 z-50 bg-[#0d111a]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-wider">
          <FaGamepad className="text-fuchsia-500 text-3xl" />
          <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            GAMEHUB
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/games" className={navLinkClass}>All Games</NavLink>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/my-profile" title={user.displayName || "My Profile"}>
                <img
                  src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-cyan-400 hover:scale-105 transition"
                />
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 text-white text-sm font-semibold hover:opacity-90 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/10 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white text-sm font-semibold hover:opacity-90 transition"
              >
                Register
              </Link>
            </div>
          )}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-200"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#111726] border-b border-white/10 px-4 py-4 flex flex-col gap-4">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/games" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            All Games
          </NavLink>
          {user ? (
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <Link
                to="/my-profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <img
                  src={user.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                  alt="Profile"
                  className="w-9 h-9 rounded-full object-cover border-2 border-cyan-400"
                />
                <span className="text-sm font-medium">{user.displayName || "Profile"}</span>
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="px-4 py-1.5 rounded-lg bg-rose-600 text-white text-sm font-semibold"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3 pt-2 border-t border-white/10">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-lg border border-cyan-400 text-cyan-400 font-semibold"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
