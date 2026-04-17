"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useParams } from "next/navigation";
import { cn } from "@/core/lib/utils";
import {
  StarIcon,
  VoltIcon,
  IncreaseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/icons";
import { useTranslation } from "@/core/i18n/hooks";
import { useBanners } from "./hooks/useBanners";

// ── Slide Data (Internal Fallback) ──────────────────────────────────────────
const FALLBACK_IMAGE = "/images/landing.jpg";

export function HeroSection() {
  const { locale } = useParams();
  const { t } = useTranslation("home");
  const autoplay = useRef(Autoplay({ delay: 7000, stopOnInteraction: true }));
  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  const { data: banners, isLoading: bannersLoading } = useBanners();

  const SLIDES_CONTENT = t("hero.slides", { returnObjects: true }) as Array<{
    title: string[];
    description: string;
  }>;

  // Final Slides logic with API preference and fallback
  const slides =
    banners && banners.length > 0
      ? banners.map((banner, index) => ({
          id: `banner-${index}`,
          title: [banner.name],
          description: banner.description,
          image: banner.image,
          link: banner.course_slug
            ? `/${locale}/courses/${banner.course_slug}`
            : `/${locale}/courses`,
        }))
      : (SLIDES_CONTENT || []).map((content, index) => ({
          id: `static-${index}`,
          ...content,
          image: FALLBACK_IMAGE,
          link: `/${locale}/courses`,
        }));

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      direction: locale === "ar" ? "rtl" : "ltr",
    },
    [autoplay.current],
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [slideCount, setSlideCount] = React.useState(slides.length);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSlideCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  if (bannersLoading) {
    return (
      <div className="w-full h-[480px] md:h-[540px] bg-gray-200 animate-pulse flex items-center justify-center">
        <div className="container flex flex-col items-center gap-4">
          <div className="h-12 w-2/3 bg-gray-300 rounded" />
          <div className="h-6 w-1/2 bg-gray-300 rounded" />
          <div className="h-12 w-40 bg-gray-300 rounded mt-4" />
        </div>
      </div>
    );
  }

  return (
    <section className="relative w-full">
      {/* ── Carousel Viewport ───────────────────────────────────────── */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="relative flex-[0_0_100%] min-w-0 h-[480px] md:h-[540px]"
            >
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.title[0]}
                fill
                className="object-cover object-center"
                priority={index === 0}
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/60" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container mx-auto">
                  <div className="flex flex-col items-center justify-center text-center">
                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                      {(slide.title || []).map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </h1>

                    {/* Description */}
                    <p className="text-sm md:text-base text-white/75 max-w-md mb-8 leading-relaxed">
                      {slide.description}
                    </p>

                    {/* Stats Row */}
                    <div className="flex items-center gap-6 mb-8">
                      {/* Reviews with avatars */}
                      <div className="flex items-center gap-3">
                        <Image
                          src="/images/reviews.svg"
                          alt="Reviews"
                          width={80}
                          height={32}
                          className="h-8 w-auto"
                        />
                        <div className="flex flex-col leading-none">
                          <div className="flex items-center gap-1">
                            <span className="text-white font-bold text-sm">
                              4.9
                            </span>
                            <StarIcon className="w-4 h-4 text-amber-400" />
                          </div>
                          <span className="text-white/60 text-xs">
                            {t("hero.stats.reviews")}
                          </span>
                        </div>
                      </div>

                      <div className="h-8 w-px bg-white/20" />

                      <div className="flex items-center gap-2">
                        <VoltIcon className="w-5 h-5 text-amber-400" />
                        <div className="flex flex-col leading-none text-start rtl:text-end">
                          <span className="text-white/60 text-xs">
                            {t("hero.stats.students")}
                          </span>
                        </div>
                      </div>

                      <div className="h-8 w-px bg-white/20" />

                      <div className="flex items-center gap-2">
                        <IncreaseIcon className="w-5 h-5 text-emerald-400" />
                        <div className="flex flex-col leading-none text-start rtl:text-end">
                          <span className="text-white/60 text-xs text-start rtl:text-end">
                            {t("hero.stats.courses")}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-4">
                      <Link href={slide.link}>
                        <button className="group px-7 py-3 bg-[#F59E0B] border-2 border-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-sm rounded-md transition-colors duration-200 flex items-center gap-2">
                          <span>{t("hero.buttons.browse")}</span>
                          <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </button>
                      </Link>
                      <Link href={`/${locale}/about`}>
                        <button className="px-7 py-3 bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold text-sm rounded-md transition-colors duration-200">
                          {t("hero.buttons.learnMore")}
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Prev / Next Arrows ──────────────────────────────────────── */}
      <button
        onClick={locale === "ar" ? scrollNext : scrollPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-colors duration-200"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>
      <button
        onClick={locale === "ar" ? scrollPrev : scrollNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-colors duration-200"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>

      {/* ── Pagination Dots (below the carousel, outside) ─────────── */}
      <div className="flex items-center justify-center gap-2 py-4 bg-background">
        {Array.from({ length: slideCount }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={cn(
              "rounded-full transition-all duration-300",
              index === selectedIndex
                ? "w-6 h-2.5 bg-primary"
                : "w-2.5 h-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50",
            )}
          />
        ))}
      </div>
    </section>
  );
}
