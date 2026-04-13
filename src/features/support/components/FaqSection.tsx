"use client";

import { FaqAccordionItem } from "./FaqAccordion";
import { useTranslation } from "@/core/i18n/hooks";
import { useFAQs } from "@/features/support/hooks/useSupport";

export function FaqSection() {
  const { t } = useTranslation("common");
  const { data, isLoading } = useFAQs();
  const faqs = data?.data || [];

  if (isLoading) {
    return (
      <section className="py-20 bg-(--bg-warm) animate-pulse">
        <div className="container mx-auto px-4 md:px-6">
          <div className="h-10 bg-muted/20 w-1/3 mb-6 rounded" />
          <div className="h-6 bg-muted/10 w-1/2 mb-12 rounded" />
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-white/50 rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-(--bg-warm)">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="w-full mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#2D264B] mb-6">
            {t("faq.section.title")}
          </h2>
          <p className="text-lg md:text-xl text-(--text-d3) leading-relaxed">
            {t("faq.section.subtitle")}
          </p>
        </div>

        {/* Accordion List */}
        <div className="w-full">
          {faqs.map((item, index) => (
            <FaqAccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
