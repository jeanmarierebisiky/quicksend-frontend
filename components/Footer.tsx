export default function Footer() {
  return (
    <footer className="relative bg-white dark:bg-black border-t border-black/10 dark:border-white/10 overflow-hidden">

      {/* 🌍 BACKGROUND DECORATION */}
      <div className="absolute inset-0 pointer-events-none opacity-10 dark:opacity-20">

        {/* AVION */}
        <svg className="absolute top-10 left-10 w-64" viewBox="0 0 200 200" fill="none">
          <path d="M10 150 C 60 50, 140 50, 190 150" stroke="currentColor" strokeWidth="2" />
          <path d="M180 140 l10 -10 -5 15 5 15 -10 -10" fill="currentColor" />
        </svg>

        {/* COLIS */}
        <svg className="absolute bottom-10 right-10 w-40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 8l-9-5-9 5 9 5 9-5zm-9 7l-9-5v7l9 5 9-5v-7l-9 5z"/>
        </svg>

        {/* VOITURE */}
        <svg className="absolute top-1/2 right-20 w-40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 11l1-3h12l1 3h1a2 2 0 012 2v4h-2a2 2 0 11-4 0H9a2 2 0 11-4 0H3v-4a2 2 0 012-2h1z"/>
        </svg>

        {/* LIVREUR */}
        <svg className="absolute top-1/3 left-1/2 w-32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a3 3 0 100 6 3 3 0 000-6zm-6 20v-6c0-2.2 1.8-4 4-4h4c2.2 0 4 1.8 4 4v6H6z"/>
        </svg>

      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-xl font-black text-black dark:text-white">
            QUICK SEND
          </h2>
          <p className="mt-3 text-sm text-black/60 dark:text-white/60">
            Plateforme de logistique moderne pour le suivi et la livraison rapide de colis entre la Chine et Madagascar.
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h3 className="font-semibold text-black dark:text-white mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm text-black/60 dark:text-white/60">
            <li>Accueil</li>
            <li>Tracking</li>
            <li>Tarifs</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="font-semibold text-black dark:text-white mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-black/60 dark:text-white/60">
            <li>Livraison express</li>
            <li>Tracking en temps réel</li>
            <li>Support 24/7</li>
            <li>Chine → Madagascar</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold text-black dark:text-white mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-black/60 dark:text-white/60">
            <li>Email: support@quicksend.com</li>
            <li>Tél: +261 384 344 119</li>
            <li>+261 383 950 419</li>
            <li>Antananarivo</li>
          </ul>
        </div>

      </div>

      {/* LEGAL LINKS */}
      <div className="relative z-10 border-t border-black/10 dark:border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-4 text-xs text-black/60 dark:text-white/60 justify-center">

          <a href="#" className="hover:text-red-600 transition">
            Conditions générales de vente
          </a>

          <a href="#" className="hover:text-red-600 transition">
            Politique de confidentialité
          </a>

          <a href="#" className="hover:text-red-600 transition">
            Mentions légales
          </a>

          <a href="#" className="hover:text-red-600 transition">
            Support
          </a>

        </div>
      </div>

      {/* WATERMARK */}
      {/* FOOTER WATERMARK SECTION */}
<div className="w-full flex justify-center items-end py-20 mt-20">
  <h1
    className="
      text-[80px] sm:text-[120px] md:text-[180px]
      font-black
      tracking-[0.2em]
      text-transparent
      bg-gradient-to-r from-red-600 via-pink-500 to-orange-400
      bg-clip-text
      opacity-10
      select-none
      leading-none
    "
  >
    QUICKSEND
  </h1>
</div>

    </footer>
  );
}