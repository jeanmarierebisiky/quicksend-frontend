"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
            Ils nous font confiance
          </h2>
          <p className="mt-3 text-black/60 dark:text-white/60">
            Avis clients sur notre service QuickSend
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000 }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >

          {/* SLIDE 1 */}
          <SwiperSlide>
            <div className="p-8 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-sm hover:scale-[1.02] transition">

              <div className="text-yellow-400 text-lg">★★★★★</div>

              <p className="mt-4 text-black/70 dark:text-white/70 leading-relaxed">
                Service rapide et fiable, colis reçu en 3 jours depuis la Chine.
              </p>

              <div className="mt-6 font-semibold text-black dark:text-white">
                Rakoto
              </div>

              <div className="text-sm text-black/50 dark:text-white/50">
                Client vérifié
              </div>

            </div>
          </SwiperSlide>

          {/* SLIDE 2 */}
          <SwiperSlide>
            <div className="p-8 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-sm hover:scale-[1.02] transition">

              <div className="text-yellow-400 text-lg">★★★★★</div>

              <p className="mt-4 text-black/70 dark:text-white/70 leading-relaxed">
                Excellent suivi des colis, très professionnel.
              </p>

              <div className="mt-6 font-semibold text-black dark:text-white">
                Ando
              </div>

              <div className="text-sm text-black/50 dark:text-white/50">
                E-commerce seller
              </div>

            </div>
          </SwiperSlide>

          {/* SLIDE 3 (bonus SaaS crédibilité) */}
          <SwiperSlide>
            <div className="p-8 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-sm hover:scale-[1.02] transition">

              <div className="text-yellow-400 text-lg">★★★★★</div>

              <p className="mt-4 text-black/70 dark:text-white/70 leading-relaxed">
                Livraison rapide et service client très réactif.
              </p>

              <div className="mt-6 font-semibold text-black dark:text-white">
                Lova
              </div>

              <div className="text-sm text-black/50 dark:text-white/50">
                Importateur
              </div>

            </div>
          </SwiperSlide>

        </Swiper>
      </div>
    </section>
  );
}