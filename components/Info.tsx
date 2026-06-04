export default function DeliveryInfo() {
  return (
    <section className="w-full mt-0 bg-white dark:bg-black">

      {/* FULL WIDTH BORDER CONTAINER */}
      <div className="w-full border-y border-black/10 dark:border-white/10">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3">

          {/* 1 */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10">
            <p className="text-sm text-black/60 dark:text-white/60">
              Livraison
            </p>
            <h3 className="text-xl font-semibold text-black dark:text-white mt-2">
              2 à 5 jours
            </h3>
            <p className="text-xs text-black/50 dark:text-white/50 mt-2">
              Recevez vos colis rapidement depuis la Chine
            </p>
          </div>

          {/* 2 */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-black/10 dark:border-white/10">
            <p className="text-sm text-black/60 dark:text-white/60">
              Départ
            </p>
            <h3 className="text-xl font-semibold text-black dark:text-white mt-2">
              Tous les Lundis
            </h3>
            <p className="text-xs text-black/50 dark:text-white/50 mt-2">
              Organisation hebdomadaire des expéditions
            </p>
          </div>

          {/* 3 */}
          <div className="p-8 md:p-10">
            <p className="text-sm text-black/60 dark:text-white/60">
              Clôture
            </p>
            <h3 className="text-xl font-semibold text-black dark:text-white mt-2">
              Samedis à minuit
            </h3>
            <p className="text-xs text-black/50 dark:text-white/50 mt-2">
              Dernière réception des colis en Chine
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}