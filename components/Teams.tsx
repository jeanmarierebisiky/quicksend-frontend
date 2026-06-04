"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const qrs = [
  { img: "/qrqs.png", name: "Quick Send" },
  { img: "/qraldo.png", name: "Aldo" },
  { img: "/qrnika.jpg", name: "Nika" },
  { img: "/qrdiary.jpg", name: "Diary" },
  { img: "/qrmit.jpg", name: "MIT" },
];

export default function Tracking() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="w-full mt-0 bg-white dark:bg-black">

      {/* TITLE */}
      <div className="text-center py-10">
        <div className="inline-flex items-center px-6 py-3 rounded-full border border-black/10 dark:border-white/10 text-sm text-black/70 dark:text-white/70">
          Nos équipes restent à votre disponibilité
        </div>
      </div>

      {/* GRID FULL WIDTH */}
      <div className="w-full border-y border-black/10 dark:border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-12">

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10">

            {qrs.map((item, index) => {
              const isActive = active === index;

              return (
                <motion.div
                  key={index}
                  onClick={() => setActive(index)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    relative cursor-pointer
                    flex flex-col items-center justify-center
                    transition-all duration-300
                  `}
                >

                  {/* IMAGE LIBRE (PLUS GRANDE) */}
                  <div
                    className={`
                      p-2 
                      bg-white dark:bg-zinc-900
                      border border-black/10 dark:border-white/10
                      shadow-sm
                      ${isActive ? "ring-2 ring-red-500" : ""}
                    `}
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="
                        object-contain
                      "
                    />
                  </div>

                  {/* LABEL */}
                  <span className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.name}
                  </span>

                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}