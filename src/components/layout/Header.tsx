"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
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
  BurgerMenuIcon,
  TimelapseIcon,
  EgyptFlagIcon,
  USFlagIcon,
} from "@/components/icons";
import { cn } from "@/core/lib/utils";
import { CategoriesBar } from "./CategoriesBar";
import { ChevronDown, Heart } from "lucide-react";
import {
  useProfile,
  useLogout,
  useUpdateLanguage,
} from "@/features/profile/hooks/useProfile";
import { NotificationsDropdown } from "@/features/notifications/components/NotificationsDropdown";
import { useCourseFilters } from "@/features/courses/hooks/useCourseFilters";

export function Header() {
  const { locale } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation("common");
  const { data: user, isLoading: isProfileLoading } = useProfile();
  const { mutate: logout } = useLogout();
  const { mutate: updateLanguage } = useUpdateLanguage();
  const { setFilter } = useCourseFilters();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || "",
  );

  // Sync state with URL as the user navigates or clears filters
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const term = searchTerm.trim();
      const currentPath = pathname;
      // If we are not on the courses list page, navigate there
      if (!currentPath.includes("/courses")) {
        router.push(`/${locale}/courses?search=${term}`);
      } else {
        // Otherwise, just update the existing filter
        setFilter("search", term || null);
      }
    }
  };

  const isLoggedIn = !!user;

  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetPasswordOpen, setResetPasswordOpen] = useState(false);
  const [otpVerificationOpen, setOtpVerificationOpen] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");

  const navLinks = [
    { title: t("nav.home"), href: `/${locale}` },
    { title: t("nav.courses"), href: `/${locale}/courses` },
    // { title: t("nav.blog"), href: `/${locale}/blog` }, // Link to 'S'
    { title: t("nav.about"), href: `/${locale}/about` },
    // { title: t("nav.contact"), href: `/${locale}/contact` },
  ];

  const changeLanguage = (newLocale: string) => {
    // If logged in, sync with backend
    if (isLoggedIn) {
      updateLanguage(newLocale as "ar" | "en");
    }

    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  // Allow global triggering of login modal
  useEffect(() => {
    const handleTriggerLogin = () => setLoginOpen(true);
    window.addEventListener("trigger-login", handleTriggerLogin);
    return () =>
      window.removeEventListener("trigger-login", handleTriggerLogin);
  }, []);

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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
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
            <DropdownMenuContent align={locale === "ar" ? "start" : "end"}>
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
              <NotificationsDropdown />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="p-0 h-10 w-auto flex items-center gap-2 bg-transparent hover:bg-transparent"
                  >
                    <Avatar className="h-9 w-9 border border-(--border)">
                      <AvatarImage src={user?.image || ""} />
                      <AvatarFallback className="bg-(--bg-warm) text-(--primary) font-bold">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden lg:flex items-center gap-2">
                      <span className="text-sm font-bold text-(--text-d1)">
                        {user?.name}
                      </span>
                      <ChevronDown className="w-4 h-4 text-(--text-d3)" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align={locale === "ar" ? "start" : "end"}
                  className="w-64 p-2 rounded-xl"
                >
                  {/* User Header */}
                  <div className="px-2 py-3 mb-1 flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-(--border)">
                      <AvatarImage src={user?.image || ""} />
                      <AvatarFallback className="bg-(--bg-warm) text-(--primary) font-bold">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-sm font-bold text-(--text-d1) truncate">
                        {user?.name}
                      </span>
                      <span className="text-xs text-(--text-d3) truncate">
                        {user?.email}
                      </span>
                    </div>
                  </div>

                  <DropdownMenuSeparator className="mb-2" />

                  {/* Group 1: Learning & Personal */}
                  <DropdownMenuItem asChild>
                    <Link
                      href={`/${locale}/profile?tab=courses`}
                      className="cursor-pointer font-medium p-2 rounded-lg flex items-center gap-2"
                    >
                      {t("nav.myCourses") || "My Courses"}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={`/${locale}/profile/favorites`}
                      className="cursor-pointer font-medium p-2 rounded-lg flex items-center gap-2"
                    >
                      {t("nav.favorites") || "Favorites"}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href={`/${locale}/profile`}
                      className="cursor-pointer font-medium p-2 rounded-lg"
                    >
                      {t("nav.settings") || "Settings"}
                    </Link>
                  </DropdownMenuItem>
                  {/* <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.shortcuts") || "Keyboard shortcuts"}
                  </DropdownMenuItem> */}

                  {/* <DropdownMenuSeparator className="my-2" /> */}

                  {/* Group 2: Organization (Placeholders) */}
                  {/* <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.companyProfile") || "Company profile"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.team") || "Team"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.invite") || "Invite colleagues"}
                  </DropdownMenuItem> */}

                  <DropdownMenuSeparator className="my-2" />

                  {/* Group 3: Resources */}
                  {/* <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.changelog") || "Changelog"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.community") || "Slack Community"}
                  </DropdownMenuItem> */}
                  <DropdownMenuItem asChild>
                    <Link
                      href={`/${locale}/faq`}
                      className="cursor-pointer font-medium p-2 rounded-lg"
                    >
                      {t("nav.support") || "Support"}
                    </Link>
                  </DropdownMenuItem>
                  {/* <DropdownMenuItem className="cursor-not-allowed opacity-50 font-medium p-2 rounded-lg">
                    {t("nav.api") || "API"}
                  </DropdownMenuItem> */}

                  {/* <DropdownMenuSeparator className="my-2" /> */}

                  {/* Group 4: Auth */}
                  <DropdownMenuItem
                    onClick={() => logout()}
                    className="cursor-pointer text-destructive font-bold p-2 disabled:opacity-50"
                  >
                    {t("auth.logout") || "Logout"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : isProfileLoading ? (
            <div className="w-10 h-10 rounded-full bg-slate-100 animate-pulse" />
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
                  <SheetTitle className="text-left font-black">
                    Upgrade
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-bold hover:text-primary transition-colors px-2 py-1"
                    >
                      {link.title}
                    </Link>
                  ))}
                  <div className="my-4 border-t pt-4">
                    {!isLoggedIn ? (
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="secondary"
                          className="font-bold"
                          onClick={() => {
                            setLoginOpen(true);
                          }}
                        >
                          {t("auth.login")}
                        </Button>
                        <Button
                          className="bg-[#41337A] font-bold"
                          onClick={() => {
                            setRegisterOpen(true);
                          }}
                        >
                          {t("auth.signUp")}
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <Button
                          variant="ghost"
                          className="justify-start font-bold h-12"
                          asChild
                        >
                          <Link href={`/${locale}/profile`}>
                            {t("nav.profile") || "Profile"}
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          className="justify-start font-bold h-12 text-destructive"
                          onClick={() => logout()}
                        >
                          {t("auth.logout") || "Logout"}
                        </Button>
                      </div>
                    )}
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
        onOTPSuccess={(email) => {
          setVerificationEmail(email);
          setForgotPasswordOpen(false);
          setResetPasswordOpen(true);

          // Update URL to include email param
          const params = new URLSearchParams(searchParams.toString());
          params.set("email", email);
          router.push(`${pathname}?${params.toString()}`);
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
