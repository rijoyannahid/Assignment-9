import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { FaGoogle } from "react-icons/fa";
import toast from "react-hot-toast";
import useTitle from "../hooks/useTitle";

const Login = () => {
  useTitle("Login");
  const { signInUser, googleLogin } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    const password = e.target.password.value;

    signInUser(email, password)
      .then(() => {
        toast.success("Welcome back to Gamehub!");
        navigate(from, { replace: true });
      })
      .catch((err) => toast.error(err.message));
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        toast.success("Logged in with Google!");
        navigate(from, { replace: true });
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-[#121826] border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-white">Login</h1>
          <p className="text-sm text-gray-400 mt-1">Access your Gamehub account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            />
            <div className="text-right mt-1.5">
              <Link
                to="/forgot-password"
                state={{ email }}
                className="text-xs text-cyan-400 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold hover:opacity-90 transition cursor-pointer"
          >
            Login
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
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-cyan-400 font-semibold hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
