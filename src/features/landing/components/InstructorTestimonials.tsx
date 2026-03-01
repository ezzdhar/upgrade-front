"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslation } from "@/core/i18n/hooks";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

export function InstructorTestimonials() {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: locale === "ar" ? "rtl" : "ltr",
  });

  const testimonials = t("instructorSuccess.testimonials", {
    returnObjects: true,
  }) as string[];

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on("select", onSelect);
    emblaApi.on("init", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("init", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const ArrowIconPrev = locale === "ar" ? ChevronRightIcon : ChevronLeftIcon;
  const ArrowIconNext = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left Column — 584px */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 py-24 flex flex-col gap-8">
            {/* Heading */}
            <div className="flex flex-col gap-6">
              <h2 className="text-[40px] font-semibold text-[#222222] leading-12 tracking-[-0.01em]">
                {t("instructorSuccess.title")}
              </h2>
              <p className="text-[18px] font-light text-[#666666] leading-8">
                {t("instructorSuccess.description")}
              </p>
            </div>

            {/* Testimonial + Buttons */}
            <div className="flex flex-col gap-8">
              {/* Testimonial Box */}
              <div className="bg-[#F8F3FF] rounded-sm p-8 flex flex-col gap-5">
                {/* Quote Icon */}
                <Image
                  src="/icons/quotes.svg"
                  alt="Quotes"
                  width={56}
                  height={56}
                />
                {/* Slider */}
                <div className="overflow-hidden" ref={emblaRef}>
                  <div className="flex">
                    {testimonials.map((text, index) => (
                      <div key={index} className="flex-[0_0_100%] min-w-0">
                        <p className="text-[18px] font-light text-[#444444] leading-6.5 tracking-[-0.015em]">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={scrollPrev}
                  className="w-12 h-12 flex items-center justify-center rounded bg-[#F5F7FA] text-[#1D2026] hover:bg-gray-200 transition-colors"
                >
                  <ArrowIconPrev className="w-6 h-6" />
                </button>
                <button
                  onClick={scrollNext}
                  className="w-12 h-12 flex items-center justify-center rounded bg-[#2A1A49] text-white hover:bg-[#1E143A] transition-colors"
                >
                  <ArrowIconNext className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column — 584px full height */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 self-stretch">
            <div className="relative w-full h-full min-h-125">
              <Image
                src="/images/instructors.svg"
                alt="Instructors Success stories"
                fill
                className="object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
