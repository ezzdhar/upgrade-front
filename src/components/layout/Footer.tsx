"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/core/i18n/hooks";
import {
  FacebookIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "@/components/icons";
import { Facebook } from "lucide-react";

import { useCategories } from "@/features/courses/hooks/useCategories";
import { useParams } from "next/navigation";

export const Footer = () => {
  const { t } = useTranslation("common");
  const { locale } = useParams<{ locale: string }>();
  const { data: categoriesData } = useCategories();

  // Show only top 9 categories to keep layout consistent
  const categories = categoriesData?.slice(0, 9) || [];

  const isRtl = locale === "ar";

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100 overflow-hidden">
      <div className="container px-4">
        {/* Main Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20 ${isRtl ? "" : "flex-row-reverse"}`}
        >
          {/* Column 4: Logo & About - ORDER FIRST IN LTR (LEFT) */}
          <div
            className={`lg:pr-8 lg:pl-0 ${isRtl ? "lg:order-last lg:pl-8 lg:pr-0" : "lg:order-first"}`}
          >
            <div className="mb-6">
              <Image
                src="/logo.svg"
                alt="Upgrade"
                width={160}
                height={40}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-[#666] leading-relaxed mb-6">
              {t("footer.aboutText")}
            </p>
          </div>

          {/* Column 1: Quick Links */}
          <div className={`${isRtl ? "lg:order-1" : "lg:order-2"}`}>
            <h3 className="text-[#2F215A] text-xl font-bold mb-8 uppercase tracking-wide">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`/${locale}`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.home")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/courses`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.courses")}
                </Link>
              </li>
              {/* Blog Link Hidden as requested */}
              {/* <li>
                <Link
                  href={`/${locale}/blog`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.blog")}
                </Link>
              </li> */}
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.aboutUs")}
                </Link>
              </li>
              {/* <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.contactUs")}
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Column 2: Our Categories - DYNAMIC */}
          <div className={`${isRtl ? "lg:order-2" : "lg:order-3"}`}>
            <h3 className="text-[#2F215A] text-xl font-bold mb-8 uppercase tracking-wide">
              {t("footer.ourCategories")}
            </h3>
            <ul className="space-y-4">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${locale}/courses?category_id=${cat.id}`}
                    className="text-[#666] hover:text-[#2F215A] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className={`${isRtl ? "lg:order-3" : "lg:order-4"}`}>
            <h3 className="text-[#2F215A] text-xl font-bold mb-8 uppercase tracking-wide">
              {t("footer.support")}
            </h3>
            <ul className="space-y-4">
              {/* <li>
                <Link
                  href={`/${locale}/help`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.helpCenter")}
                </Link>
              </li> */}
              <li>
                <Link
                  href={`/${locale}/faq`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.faqs")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/terms`}
                  className="text-[#666] hover:text-[#2F215A] transition-colors"
                >
                  {t("footer.terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#666] text-sm font-medium">
            {t("footer.copyright")}
          </p>

          <div className="flex items-center gap-4">
            <SocialLink
              href="https://facebook.com"
              icon={<Facebook className="w-5 h-5" />}
            />
            <SocialLink
              href="https://tiktok.com"
              icon={<TikTokIcon className="w-5 h-5" />}
            />
            <SocialLink
              href="https://whatsapp.com"
              icon={<WhatsAppIcon className="w-5 h-5" />}
            />
            <SocialLink
              href="https://linkedin.com"
              icon={<LinkedInIcon className="w-5 h-5" />}
            />
            <SocialLink
              href="https://youtube.com"
              icon={<YoutubeIcon className="w-5 h-5" />}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({
  href,
  icon,
}: {
  href: string;
  icon: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-[#2F215A] text-white flex items-center justify-center hover:bg-[#41337A] transition-all transform hover:-translate-y-1 shadow-md"
  >
    {icon}
  </a>
);
