"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";
import {
  Lightbulb,
  Monitor,
  UserPlus,
  CreditCard,
  Award,
  FileText,
  Users,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

interface SectionProps {
  id: string;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}

const Section = ({ id, icon: Icon, title, children }: SectionProps) => (
  <div id={id} className="mb-16 scroll-mt-28">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-10 h-10 rounded-xl bg-(--bg-warm) border border-(--border) flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-(--primary)" />
      </div>
      <h2 className="text-2xl md:text-3xl font-black text-(--text-d1)">
        {title}
      </h2>
    </div>
    <div className="text-base md:text-lg text-(--text-d3) leading-relaxed">
      {children}
    </div>
    <hr className="border-(--border) mt-16" />
  </div>
);

export function TermsContent() {
  const { t } = useTranslation("legal");

  return (
    <div className="w-full">
      {/* Introduction */}
      <Section
        id="introduction"
        icon={Lightbulb}
        title={t("terms.content.introduction.title")}
      >
        <p>{t("terms.content.introduction.text")}</p>
      </Section>

      {/* Use of the Platform */}
      <Section
        id="useOfPlatform"
        icon={Monitor}
        title={t("terms.content.useOfPlatform.title")}
      >
        <p className="mb-4">{t("terms.content.useOfPlatform.text")}</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          {(t("terms.content.useOfPlatform.list") as unknown as string[]).map(
            (item, idx) => (
              <li key={idx}>{item}</li>
            ),
          )}
        </ul>
        <p className="italic font-medium text-(--text-d2)">
          {t("terms.content.useOfPlatform.footer")}
        </p>
      </Section>

      {/* Course Enrollment */}
      <Section
        id="courseEnrollment"
        icon={UserPlus}
        title={t("terms.content.courseEnrollment.title")}
      >
        <p className="mb-4">{t("terms.content.courseEnrollment.text")}</p>
        <ul className="list-disc pl-6 space-y-2">
          {(
            t("terms.content.courseEnrollment.list") as unknown as string[]
          ).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </Section>

      {/* Payments & Refunds */}
      <Section
        id="paymentsRefunds"
        icon={CreditCard}
        title={t("terms.content.paymentsRefunds.title")}
      >
        <ul className="list-disc pl-6 space-y-2">
          {(t("terms.content.paymentsRefunds.list") as unknown as string[]).map(
            (item, idx) => (
              <li key={idx}>{item}</li>
            ),
          )}
        </ul>
      </Section>

      {/* Certificates */}
      <Section
        id="certificates"
        icon={Award}
        title={t("terms.content.certificates.title")}
      >
        <p>{t("terms.content.certificates.text")}</p>
      </Section>

      {/* Intellectual Property */}
      <Section
        id="intellectualProperty"
        icon={FileText}
        title={t("terms.content.intellectualProperty.title")}
      >
        <p className="mb-4">{t("terms.content.intellectualProperty.text")}</p>
        <p className="font-bold mb-4">
          {t("terms.content.intellectualProperty.subText")}
        </p>
        <ul className="list-disc pl-6 space-y-2">
          {(
            t("terms.content.intellectualProperty.list") as unknown as string[]
          ).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </Section>

      {/* User Conduct */}
      <Section
        id="userConduct"
        icon={Users}
        title={t("terms.content.userConduct.title")}
      >
        <p className="mb-4">{t("terms.content.userConduct.text")}</p>
        <ul className="list-disc pl-6 space-y-2">
          {(t("terms.content.userConduct.list") as unknown as string[]).map(
            (item, idx) => (
              <li key={idx}>{item}</li>
            ),
          )}
        </ul>
      </Section>

      {/* Privacy */}
      <Section
        id="privacy"
        icon={ShieldCheck}
        title={t("terms.content.privacy.title")}
      >
        <p>{t("terms.content.privacy.text")}</p>
      </Section>

      {/* Limitation of Liability */}
      <Section
        id="limitationLiability"
        icon={AlertCircle}
        title={t("terms.content.limitationLiability.title")}
      >
        <p className="mb-4">{t("terms.content.limitationLiability.text")}</p>
        <ul className="list-disc pl-6 space-y-2">
          {(
            t("terms.content.limitationLiability.list") as unknown as string[]
          ).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
