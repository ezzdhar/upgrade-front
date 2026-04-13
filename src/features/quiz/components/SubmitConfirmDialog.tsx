import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

interface SubmitConfirmDialogProps {
  isOpen: boolean;
  totalQuestions: number;
  answeredCount: number;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function SubmitConfirmDialog({
  isOpen,
  totalQuestions,
  answeredCount,
  isSubmitting,
  onConfirm,
  onCancel,
}: SubmitConfirmDialogProps) {
  const { t, i18n } = useTranslation("quiz");
  const isRtl = i18n.language === "ar";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#1E293B]/60 backdrop-blur-sm z-50"
            onClick={onCancel}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className={cn(
              "bg-white rounded-2xl shadow-xl w-full max-w-[480px] p-8 flex flex-col items-center sm:items-start",
              isRtl ? "text-right" : "text-left"
            )}>
              <h2 className={cn("text-xl font-bold text-[#1E293B] mb-3", isRtl && "w-full text-right")}>
                {t("confirmSubmit")}
              </h2>
              
              <p className={cn("text-[#64748B] text-[15px] leading-relaxed mb-8", isRtl && "w-full text-right")}>
                {t("confirmSubmitMessage", { answered: answeredCount, total: totalQuestions })}
              </p>

              <div className={cn(
                "w-full flex justify-center sm:justify-end gap-3",
                isRtl && "sm:flex-row-reverse"
              )}>
                <Button
                  variant="outline"
                  className="px-6 h-11 text-sm font-medium border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B] transition-colors"
                  onClick={onCancel}
                  disabled={isSubmitting}
                >
                  {t("reviewAnswer")}
                </Button>
                <Button
                  className="px-6 h-11 text-sm font-medium bg-[#2E1E5B] text-white hover:bg-[#3E2B7A] transition-colors border-none"
                  onClick={onConfirm}
                  isLoading={isSubmitting}
                >
                  {t("submit")}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
