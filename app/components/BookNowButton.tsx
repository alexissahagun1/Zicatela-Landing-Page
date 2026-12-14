"use client";

import { BOOKING_URL } from "@/lib/site";
import { useLanguage } from "../contexts/LanguageContext";

export default function BookNowButton() {
  const { language } = useLanguage();

  return (
    <a
      href={BOOKING_URL}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex h-[clamp(48px,calc(var(--f)*63),63px)] w-[clamp(280px,calc(var(--f)*447),447px)] max-w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-center rounded-[50px] bg-[#a04e39f7] font-[family-name:var(--font-courier)] text-[clamp(20px,calc(var(--f)*32),32px)] leading-none text-[#efefef] uppercase transition-colors hover:bg-[#883f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222]"
    >
      {language === "es" ? "Reservar ahora" : "Book now"}
    </a>
  );
}
