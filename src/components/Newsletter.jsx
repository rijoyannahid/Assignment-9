import { useState } from "react";
import toast from "react-hot-toast";
import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Welcome to the Gamehub underground.");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#141c2f] via-[#1c1330] to-[#141c2f] border border-fuchsia-500/30 p-8 md:p-12 text-center">
      <div className="max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
          Stay In The Loop
        </span>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white">
          Subscribe to the Gamehub Newsletter
        </h2>
        <p className="text-gray-300 text-sm md:text-base">
          Get weekly updates on fresh indie releases, developer spotlights, and exclusive game drops straight to your inbox.
        </p>
        <form
          onSubmit={handleSubscribe}
          className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            className="flex-1 px-4 py-3 rounded-xl bg-[#0b0e14] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
          >
            <FaPaperPlane /> Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
