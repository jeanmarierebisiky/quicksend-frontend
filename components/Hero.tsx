"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[430px] flex items-center overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/plane.jpg')",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50" />

      {/* 🌍 SVG BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 pointer-events-none opacity-20">

        {/* ✈️ AIRPLANE PATH */}
        <svg
          className="absolute top-10 left-10 w-[300px]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M10 150 C 60 20, 140 20, 190 150"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M180 140 l10 -10 -5 15 5 15 -10 -10"
            fill="white"
          />
        </svg>

        {/* 📦 PACKAGE ICONS */}
        <svg
          className="absolute bottom-10 right-10 w-40 opacity-70"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path d="M21 8l-9-5-9 5 9 5 9-5zm-9 7l-9-5v7l9 5 9-5v-7l-9 5z"/>
        </svg>

        <svg
          className="absolute top-1/2 right-1/3 w-24 opacity-40"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path d="M21 8l-9-5-9 5 9 5 9-5zm-9 7l-9-5v7l9 5 9-5v-7l-9 5z"/>
        </svg>

        {/* 🌍 LOGISTICS NODES */}
        <svg
          className="absolute top-1/3 left-1/2 w-[200px]"
          viewBox="0 0 200 200"
        >
          <circle cx="30" cy="50" r="3" fill="white" />
          <circle cx="90" cy="80" r="3" fill="white" />
          <circle cx="150" cy="120" r="3" fill="white" />
          <circle cx="110" cy="160" r="3" fill="white" />
        </svg>

      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">

        <div className="flex flex-col items-start gap-6">

          {/* LOGO */}
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            src="/logo.png"
            alt="Quick Send"
            className="max-w-[280px] md:max-w-[350px] pt-20"
          />

          {/* TEXT BOX */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="
              relative
              bg-white/90 dark:bg-black/70
              text-black dark:text-white
              px-6 py-5
              w-full md:w-1/2
              text-base md:text-lg
              font-medium
              rounded-l
              shadow-lg
              mb-10
              backdrop-blur-md
            "
          >
            Envoi rapide et sécurisé de vos colis depuis la Chine vers Madagascar

            {/* FLECHE */}
            <div
              className="
                absolute top-0 right-[-30px]
                hidden md:block
                w-0 h-0
                border-t-[50px] border-b-[50px]
                border-l-[30px]
                border-t-transparent border-b-transparent
                border-l-white/90 dark:border-l-black/70
              "
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}