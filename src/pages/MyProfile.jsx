import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import useTitle from "../hooks/useTitle";

const MyProfile = () => {
  useTitle("My Profile");
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-[#121826] border border-white/10 rounded-2xl p-8 text-center space-y-5 shadow-2xl">
        <img
          src={user?.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
          alt={user?.displayName || "User"}
          className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-cyan-400"
        />
        <div>
          <h1 className="text-2xl font-extrabold text-white">
            {user?.displayName || "Gamer"}
          </h1>
          <p className="text-sm text-gray-400 mt-1">{user?.email}</p>
        </div>

        <Link
          to="/update-profile"
          className="inline-block w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition"
        >
          Update Profile
        </Link>
      </div>
    </div>
  );
};

export default MyProfile;
