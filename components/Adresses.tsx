"use client";

import { useState } from "react";

export default function AddressSection() {
  const [copied, setCopied] = useState(false);

  const address = `姓名 : VOTRE NOM
手机号码 : 18680208174
地址 : 广州市越秀区万福路136号凯丽斯酒店A203房
(VOTRE NOM / EXPRESS ou 5Days ou BATTERY / NUMÉRO MADA)`;

  const copyAddress = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    
    <section className="w-full bg-white dark:bg-black  border-black/10 dark:border-white/10">
<div className="text-center ">

  {/* BADGE */}
  <div className="inline-flex items-center px-5 py-2 rounded-full mt-10
  border border-black/10 dark:border-white/10 text-xs text-black/60 dark:text-white/60">
    📍 Adresses de livraison officielles
  </div>

  {/* DESCRIPTION */}
  <p className="mt-2 text-sm text-black/60 dark:text-white/60 max-w-xl mx-auto">
Toujours plus rapide et sécurisé!
  </p>

</div>
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">

        {/* ADDRESS CARD */}
        <div className="border border-black/10 dark:border-white/10  p-6 bg-white dark:bg-zinc-900">

              <h2 className="relative text-xl md:text-2xl font-black text-center mb-6 text-black dark:text-white">
      <span className="bg-gradient-to-r from-red-500 via-red-600 to-pink-500 bg-clip-text text-transparent">
        Adresse de livraison à Guangzhou
      </span>

      {/* glow line */}
      <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-40 h-[2px] bg-gradient-to-r from-red-500 to-pink-500 blur-sm opacity-70" />
      </h2>

          <div className=" dark:bg-white/5 rounded-xl p-4 text-sm text-black/70 dark:text-white/70 whitespace-pre-line">
            {address}
          </div>

            <button
      onClick={copyAddress}
      className="
        mt-5 w-full
        flex items-center justify-center gap-2
        py-3 px-5
        rounded-xl
        bg-gradient-to-r from-red-600 to-red-500
        text-white font-semibold
        shadow-lg shadow-red-500/20
        hover:scale-[1.02] active:scale-95
        transition
      "
    >
      {/* SVG COPY ICON */}
      {!copied ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm4 4H8a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2zm0 18H8V7h12v16z"/>
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20 6L9 17l-5-5 1.41-1.41L9 14.17 18.59 4.59 20 6z"/>
        </svg>
      )}

      {copied ? "Adresse copiée" : "Copier l'adresse"}
    </button>

        </div>

        {/* WARNING + INFO CARD */}
        <div className="
  border border-black/10 dark:border-white/10
  p-6
  bg-white dark:bg-zinc-900
  flex flex-col gap-6
  shadow-lg
">

  {/* WARNING SECTION */}
  <div className="flex items-start gap-4">
    
    {/* SVG WARNING (remplace image) */}
<div className="w-14 h-14 flex items-center justify-center text-red-600">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3 2 7l10 4 10-4-10-4z" />
    <path d="M2 17l10 4 10-4" />
    <path d="M2 12l10 4 10-4" />
  </svg>
</div>

    <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed">
        Veuillez préciser correctement votre nom, votre numéro de téléphone ainsi que le type d’envoi que vous avez choisi.
    </p>
  </div>

  {/* LOCATION SECTION */}
  <div className="text-center">

    {/* SVG MAP / LOCATION ICON */}
   <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-red-500/10 text-red-600 mb-3 relative">

  {/* outer pulse slow */}
  <span className="absolute inset-0 rounded-full bg-red-500/20 animate-ping opacity-40" />

  {/* inner pulse fast */}
  <span className="absolute inset-2 rounded-full bg-red-500/20 animate-pulse opacity-60" />

  <a
    href="https://maps.app.goo.gl/Tg7PfnB9oGAZ4pYP6?g_st=afm"
    target="_blank"
    className="relative z-10"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-7 h-7 animate-[pulse_1.2s_ease-in-out_infinite]"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z"/>
    </svg>
  </a>

</div>

    
    <p className="mt-4 font-semibold text-black/70 dark:text-white/70">
      ANDRAVOAHANGY AMBANY À CÔTÉ CAISSE D'EPARGNE
      <span className="block font-semibold">
        WESTERN UNION
      </span>
    </p>

    <a
  href="https://maps.app.goo.gl/Tg7PfnB9oGAZ4pYP6?g_st=afm"
  target="_blank"
  className="
    inline-flex items-center gap-2 mt-4
    px-5 py-2
    rounded-full
    border 
    transition
    font-medium
    text-xs
  "
>

  Cliquer ici pour le voir sur Google Maps
</a>
  </div>


</div>

      </div>
    </section>
  );
}