"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, Send, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SubmitConfirmDialogProps {
  isOpen: boolean;
  totalQuestions: number;
  answeredCount: number;
  flaggedCount: number;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function SubmitConfirmDialog({
  isOpen,
  totalQuestions,
  answeredCount,
  flaggedCount,
  isSubmitting,
  onConfirm,
  onCancel,
}: SubmitConfirmDialogProps) {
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
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-[480px] p-8 text-center sm:text-left flex flex-col items-center sm:items-start">
              <h2 className="text-xl font-bold text-[#1E293B] mb-3">
                Submit Exam?
              </h2>
              
              <p className="text-[#64748B] text-[15px] leading-relaxed mb-8">
                Are you sure you want to submit your exam? You have answered {answeredCount} out of {totalQuestions} questions. This action cannot be undone.
              </p>

              <div className="w-full flex justify-center sm:justify-end gap-3">
                <Button
                  variant="outline"
                  className="px-6 h-11 text-sm font-medium border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B] transition-colors"
                  onClick={onCancel}
                  disabled={isSubmitting}
                >
                  Review Answer
                </Button>
                <Button
                  className="px-6 h-11 text-sm font-medium bg-[#2E1E5B] text-white hover:bg-[#3E2B7A] transition-colors border-none"
                  onClick={onConfirm}
                  isLoading={isSubmitting}
                >
                  Submit Exam
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
