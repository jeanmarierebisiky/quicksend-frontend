export default function ContactSection() {
  return (
    <section className="w-full py-20 bg-white dark:bg-black border-t border-black/10 dark:border-white/10">

      {/* TITLE */}
                <div className="flex justify-center mb-6">
        <div className="inline-flex items-center px-6 py-3 rounded-full border border-black/10 dark:border-white/10">
            
            <p className="text-sm text-black/60 dark:text-white/60 text-center">
            Support disponible pour vos colis et livraisons
            </p>

        </div>
        </div>

      {/* FULL WIDTH TABLE */}
      <div className="w-full border-t border-b border-black/10 dark:border-white/10">

        <div className="grid md:grid-cols-2 w-full">

          {/* PHONE */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3 mb-4 text-red-600">
               <svg
  xmlns="http://www.w3.org/2000/svg"
  className="w-5 h-5"
  viewBox="0 0 24 24"
  fill="currentColor"
>
  <path d="M6 2h12v3H6V2zm-1 4h14v2H5V6zm1 3h12v13H6V9zm2 2v2h2v-2H8zm0 4v2h2v-2H8zm4-4v2h2v-2h-2zm0 4v2h2v-2h-2z"/>
  <path d="M8 1h8v1H8V1z"/>
</svg>
              <h3 className="font-semibold">Téléphones</h3>
            </div>

            <p className="text-sm text-black/70 dark:text-white/70">
              +261 384 344 119
            </p>
            <p className="text-sm text-black/70 dark:text-white/70">
              +261 383 950 419
            </p>
          </div>

          {/* HOURS */}
          <div className="p-8">
            <div className="flex items-center gap-3 mb-4 text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1a11 11 0 1011 11A11 11 0 0012 1zm1 11h5v2h-7V6h2z"/>
              </svg>
              <h3 className="font-semibold">Horaires</h3>
            </div>

            <p className="text-sm text-black/70 dark:text-white/70">
              Lundi - Vendredi : 8h30 à 17h
            </p>
            <p className="text-sm text-black/70 dark:text-white/70">
              Samedi : 8h30 à 14h
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}