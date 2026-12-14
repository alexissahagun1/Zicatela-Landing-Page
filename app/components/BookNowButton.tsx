"use client";

import { BOOKING_URL } from "@/lib/site";
import { useLanguage } from "../contexts/LanguageContext";

export default function BookNowButton() {
  const { language } = useLanguage();

  return (
    <a
      href={BOOKING_URL}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 -translate-x-1/2
        flex h-11 w-[260px] max-w-[calc(100%-2rem)] items-center justify-center md:h-[46px] md:w-[320px]
        rounded-full bg-[#a04e39f7] pt-0.5 backdrop-blur-sm
        whitespace-nowrap font-[family-name:var(--font-courier)] text-[18px] leading-none text-[#efefef] uppercase md:text-[22px]
        transition-colors hover:bg-[#883f2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222]"
    >
      {language === "es" ? "Reserva tu estancia" : "Book your stay"}
    </a>
  );
}
