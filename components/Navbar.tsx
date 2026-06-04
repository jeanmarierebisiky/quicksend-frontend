"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  // 👇 SIMULATION USER (remplace plus tard par API / NextAuth)

  const user = { name: "Jean", role: "admin" };

  const [dark, setDark] = useState(false);

  // init theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="
        fixed top-0 z-50 w-full
        backdrop-blur-xl
        bg-gradient-to-r from-red-600 to-red-500
        text-white
      "
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="QuickSend"
            className="h-20 w-20 object-cover bg-blue-200 shadow dark:bg-white"
          />
          
        </div>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white dark:text-white/70">
          <a className="hover:text-black dark:hover:text-white transition" href="#">Accueil</a>
          <a className="hover:text-black dark:hover:text-white transition" href="#">Tracking</a>
          <a className="hover:text-black dark:hover:text-white transition" href="#">Tarifs</a>
          <a className="hover:text-black dark:hover:text-white transition" href="#">Contact</a>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="
              p-2 rounded-xl
              bg-black/5 dark:bg-white/10
              hover:scale-105 transition
            "
          >
            {dark ? (
              // SUN ICON
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-yellow-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 4.5a1 1 0 011 1V7a1 1 0 11-2 0V5.5a1 1 0 011-1zM12 17a1 1 0 011 1v1.5a1 1 0 11-2 0V18a1 1 0 011-1zM4.5 12a1 1 0 011-1H7a1 1 0 110 2H5.5a1 1 0 01-1-1zM17 11a1 1 0 110 2h1.5a1 1 0 110-2H17zM6.3 6.3a1 1 0 011.4 0l1 1a1 1 0 11-1.4 1.4l-1-1a1 1 0 010-1.4zM15.3 15.3a1 1 0 011.4 0l1 1a1 1 0 11-1.4 1.4l-1-1a1 1 0 010-1.4zM17.7 6.3a1 1 0 010 1.4l-1 1a1 1 0 11-1.4-1.4l1-1a1 1 0 011.4 0zM8.7 15.3a1 1 0 010 1.4l-1 1a1 1 0 11-1.4-1.4l1-1a1 1 0 011.4 0zM12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              // MOON ICON
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-black"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 109.8 9.8z" />
              </svg>
            )}
          </button>

          {/* CTA */}
         {!user ? (
 <button
  className="
    px-4 py-2 rounded-full
    bg-black text-white
    dark:bg-white dark:text-black
    font-medium
    hover:scale-105 transition
    flex items-center gap-2
  "
>
  {/* USER ICON */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5z"/>
  </svg>

  Connexion
</button>
) : (
  <div className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-sm
   text-black dark:text-white flex items-center gap-2">
    <span className="font-semibold">{user.name}</span>
    <span className="text-black/60 dark:text-white/60">({user.role})</span>
  </div>
)}

        </div>
      </div>
    </motion.nav>
  );
}