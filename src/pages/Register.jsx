import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { FaGoogle } from "react-icons/fa";
import toast from "react-hot-toast";
import useTitle from "../hooks/useTitle";

const Register = () => {
  useTitle("Register");
  const { createUser, updateUserProfile, googleLogin } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }
    if (!/[A-Z]/.test(password)) {
      return setError("Password must contain at least one uppercase letter.");
    }
    if (!/[a-z]/.test(password)) {
      return setError("Password must contain at least one lowercase letter.");
    }

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, photoURL).then(() => {
          toast.success("Registration successful!");
          navigate("/");
        });
      })
      .catch((err) => setError(err.message));
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        toast.success("Registered with Google!");
        navigate("/");
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-[#121826] border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-white">Create Account</h1>
          <p className="text-sm text-gray-400 mt-1">Join the Gamehub community</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Your full name"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Photo URL</label>
            <input
              type="url"
              name="photoURL"
              required
              placeholder="https://example.com/avatar.jpg"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          {error && <p className="text-rose-400 text-xs font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition cursor-pointer"
          >
            Register
          </button>
        </form>

        <div className="flex items-center gap-3">
          <div className="h-px bg-white/10 flex-1"></div>
          <span className="text-xs text-gray-400">OR</span>
          <div className="h-px bg-white/10 flex-1"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full py-2.5 rounded-xl border border-white/20 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/5 transition cursor-pointer"
        >
          <FaGoogle className="text-rose-400" /> Continue with Google
        </button>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
