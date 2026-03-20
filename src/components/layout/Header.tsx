"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import { LoginModal } from "@/features/auth/LoginModal";
import { ForgotPasswordModal } from "@/features/auth/ForgotPasswordModal";
import { ResetPasswordModal } from "@/features/auth/ResetPasswordModal";
import { SignUpModal } from "@/features/auth/SignUpModal";
import { OTPVerificationModal } from "@/features/auth/OTPVerificationModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  SearchIcon,
  BellIcon,
  BurgerMenuIcon,
  TimelapseIcon,
  EgyptFlagIcon,
  USFlagIcon,
} from "@/components/icons";
import { cn } from "@/core/lib/utils";
import { CategoriesBar } from "./CategoriesBar";

export function Header() {
  const { locale } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation("common");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [otpVerificationOpen, setOtpVerificationOpen] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");

  const navLinks = [
    { title: t("nav.home"), href: `/${locale}` },
    { title: t("nav.courses"), href: `/${locale}/courses` },
    { title: t("nav.blog"), href: `/${locale}/blog` }, // Link to 'S'
    { title: t("nav.about"), href: `/${locale}/about` },
    { title: t("nav.contact"), href: `/${locale}/contact` },
  ];

  const changeLanguage = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white backdrop-blur-3xl supports-backdrop-filter:bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4">
        {/* Left: Logo & Nav Links (Desktop) */}
        <div className="flex items-center gap-8">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <Image
              src="/logo.svg"
              alt="Upgrade Logo"
              width={140}
              height={40}
              className="h-10 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
              >
                {link.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Search (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
            <SearchIcon className="w-4 h-4" />
          </div>
          <Input
            placeholder={t("search.placeholder")}
            className="pl-10 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary h-10 w-full rounded-md"
          />
        </div>

        {/* Right: Lang, Auth/User */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 px-2"
              >
                {locale === "ar" ? (
                  <EgyptFlagIcon className="w-5 h-5" />
                ) : (
                  <USFlagIcon className="w-5 h-5" />
                )}
                <span className="hidden sm:inline-block text-xs uppercase font-bold">
                  {locale === "ar" ? "AR" : "EN"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => changeLanguage("ar")}
                className="flex items-center gap-2 cursor-pointer"
              >
                <EgyptFlagIcon className="w-5 h-5" />
                <span>العربية</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => changeLanguage("en")}
                className="flex items-center gap-2 cursor-pointer"
              >
                <USFlagIcon className="w-5 h-5" />
                <span>English</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="h-6 w-px bg-border hidden sm:block"></div>

          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <BellIcon className="w-5 h-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="p-0 h-10 w-auto flex items-center gap-2 bg-transparent hover:bg-transparent"
                  >
                    <Avatar className="h-9 w-9 border">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>UN</AvatarFallback>
                    </Avatar>
                    <div className="hidden lg:flex flex-col items-start leading-none gap-1">
                      <span className="text-sm font-semibold">Mohamed</span>
                      <svg
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        className="opacity-50"
                      >
                        <path
                          d="M1 1L5 5L9 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="cursor-pointer">
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    My Courses
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setIsLoggedIn(false)}
                    className="cursor-pointer text-destructive"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex text-foreground font-semibold"
                onClick={() => setLoginOpen(true)}
              >
                {t("auth.login")}
              </Button>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 flex items-center gap-2 h-10"
                onClick={() => setRegisterOpen(true)}
              >
                <TimelapseIcon className="w-4 h-4" />
                {t("auth.signUp")}
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <BurgerMenuIcon className="w-6 h-6 text-[#2D2D2D]" />
                </Button>
              </SheetTrigger>
              <SheetContent side={locale === "ar" ? "right" : "left"}>
                <SheetHeader>
                  <SheetTitle className="text-left">Upgrade</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      {link.title}
                    </Link>
                  ))}
                  <div className="my-4 border-t pt-4">
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setLoginOpen(true);
                        }}
                      >
                        {t("auth.login")}
                      </Button>
                      <Button
                        className="bg-[#41337A]"
                        onClick={() => {
                          setRegisterOpen(true);
                        }}
                      >
                        {t("auth.signUp")}
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <CategoriesBar />

      <LoginModal
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onSignUpClick={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
        onForgotPasswordClick={() => {
          setLoginOpen(false);
          setForgotPasswordOpen(true);
        }}
      />

      <SignUpModal
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onLoginClick={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
        onSuccess={(email) => {
          setVerificationEmail(email);
          setOtpVerificationOpen(true);
        }}
      />

      <OTPVerificationModal
        open={otpVerificationOpen}
        onOpenChange={setOtpVerificationOpen}
        email={verificationEmail}
        onSuccess={() => {
          setOtpVerificationOpen(false);
          setLoginOpen(true);
        }}
      />

      <ForgotPasswordModal
        open={forgotPasswordOpen}
        onOpenChange={setForgotPasswordOpen}
        onBackToLoginClick={() => {
          setForgotPasswordOpen(false);
          setLoginOpen(true);
        }}
        onOTPSuccess={() => {
          setForgotPasswordOpen(false);
          setResetPasswordOpen(true);
        }}
      />

      <ResetPasswordModal
        open={resetPasswordOpen}
        onOpenChange={setResetPasswordOpen}
        onLoginClick={() => {
          setResetPasswordOpen(false);
          setLoginOpen(true);
        }}
      />
    </header>
  );
}
