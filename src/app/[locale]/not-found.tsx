"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveLeft } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

export default function NotFound() {
  const { t, i18n } = useTranslation("common");
  const isRTL = i18n.language === "ar";

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-start order-2 lg:order-1">
            <h1 className="text-6xl md:text-8xl font-black text-[#2D264B] mb-4">
              {t("notFound.title")}
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D264B] mb-8">
              {t("notFound.subtitle")}
            </h2>
            <p className="text-base md:text-lg text-[#A0A0A0] leading-relaxed mb-10 max-w-xl">
              {t("notFound.description")}
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-[#2D264B] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#3D3560] transition-all shadow-lg group"
            >
              <MoveLeft
                className={cn(
                  "w-5 h-5 transition-transform group-hover:-translate-x-1",
                  isRTL && "rotate-180 group-hover:translate-x-1",
                )}
              />
              <span>{t("notFound.backBtn")}</span>
            </Link>
          </div>

          {/* Illustration */}
          <div className="flex-1 flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-md aspect-square">
              <Image
                src="/images/404.svg"
                alt="404 Not Found"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
