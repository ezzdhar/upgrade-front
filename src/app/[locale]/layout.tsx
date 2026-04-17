import React, { Suspense } from "react";
import type { Metadata } from "next";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { I18nProvider } from "@/core/i18n/provider";
import QueryProvider from "@/core/providers/QueryProvider";
import { Toaster } from "react-hot-toast";
import { Cairo } from "next/font/google";
import { cn } from "@/core/lib/utils";
import { ScrollToTop } from "@/components/common/ScrollToTop";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Upgrade Platform",
  description: "Highly scalable EdTech platform with modern architecture",
  icons: {
    icon: "/logo.svg",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          cairo.variable,
        )}
      >
        <QueryProvider>
          <I18nProvider locale={locale}>
            <Toaster position="top-center" />
            <Suspense>
              <Header />
            </Suspense>
            <main className="min-h-[calc(100vh-64px)]">{children}</main>
            <Footer />
            <ScrollToTop />
          </I18nProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
