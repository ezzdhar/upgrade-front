"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/core/lib/utils";

interface FaqItemProps {
  question: string;
  answer: string;
  isFirst?: boolean;
}

export function FaqAccordionItem({ question, answer, isFirst }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-(--border) rounded-2xl overflow-hidden mb-4 bg-white shadow-sm transition-all hover:border-(--primary)/30">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between p-5 md:p-6 text-start transition-colors",
          isOpen && isFirst ? "bg-[#2D264B] text-white" : "text-(--text-d1)",
        )}
      >
        <div className="flex items-center gap-4">
          {isFirst && isOpen && (
            <div className="relative w-20 h-6 shrink-0 mr-2 border-r border-white/20 pr-4">
              <Image
                src="/images/logo_light.svg"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          )}
          <span
            className={cn(
              "text-base md:text-lg font-bold leading-tight",
              isOpen && isFirst ? "text-white" : "text-(--text-d1)",
            )}
          >
            {question}
          </span>
        </div>

        <div
          className={cn(
            "shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all",
            isOpen ? "border-current rotate-0" : "border-(--border) rotate-0",
          )}
        >
          {isOpen ? (
            <Minus className="w-5 h-5" />
          ) : (
            <Plus className="w-5 h-5" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-6 md:p-8 pt-0 text-base md:text-lg text-(--text-d3) leading-relaxed">
              <div className="max-w-4xl">{answer}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
