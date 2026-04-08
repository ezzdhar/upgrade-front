"use client";

import React from "react";
import { FaqAccordionItem } from "./FaqAccordion";
import { useTranslation } from "@/core/i18n/hooks";

const FAQ_DATA = [
  {
    id: 1,
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit ?",
    answer:
      "It stands for frequently-asked questions, and it's a page on a website that gives quick answers to customer questions. The idea is to keep the answers short and direct so that people find info quickly.",
    isFirst: true,
  },
  {
    id: 2,
    question: "Is it legal to remove negative reviews on Amazon?",
    answer:
      "It stands for frequently-asked questions, and it's a page on a website that gives quick answers to customer questions. The idea is to keep the answers short and direct so that people find info quickly.",
  },
  {
    id: 3,
    question: "Is it legal to remove negative reviews on Amazon?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 4,
    question: "Is it legal to remove negative reviews on Amazon?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 5,
    question: "Is it legal to remove negative reviews on Amazon?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

import { useFAQs } from "@/features/static-content/hooks/useContent";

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
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#2D264B] mb-6">
            {t("faq.section.title")}
          </h2>
          <p className="text-lg md:text-xl text-(--text-d3) leading-relaxed">
            {t("faq.section.subtitle")}
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-5xl">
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
