import { ComponentProps } from "react";
import Image from "next/image";
import { cn } from "@/core/lib/utils";

export * from "./SocialIcons";

export type IconProps = ComponentProps<"svg">;

// ----------------------------------------------------------------
// NOTE: Google, Facebook, EgyptFlag icons keep their original colors.
// All other icons use `currentColor` so they can be tinted via CSS/className.
// ----------------------------------------------------------------

// ─── Logo ────────────────────────────────────────────────────────────────────

export const LogoIcon = ({ className, ...props }: IconProps) => (
  <svg
    viewBox="0 0 140 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("h-10 w-auto", className)}
    {...props}
  >
    {/* Reuse the /logo.svg as an image src in practice; this is a placeholder path */}
    <image href="/logo.svg" width="140" height="40" />
  </svg>
);

// ─── Search ──────────────────────────────────────────────────────────────────

export const SearchIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-5 h-5", className)}
    {...props}
  >
    <path
      d="M3.08727 9.44273C2.63227 5.74148 5.74734 2.62641 9.44859 3.08141C11.8986 3.37892 13.9289 5.32177 14.3402 7.75426C14.6375 9.53017 14.095 11.2013 13.0453 12.4261L13.2894 12.6625H13.9808L17.6908 16.39C18.0495 16.7487 18.0495 17.335 17.6908 17.6937C17.332 18.0524 16.7458 18.0525 16.3871 17.6937L12.6683 13.975V13.2836L12.432 13.0394C11.2071 14.0891 9.53603 14.6317 7.76012 14.3343C5.32763 13.9231 3.38478 11.8927 3.08727 9.44273ZM8.73082 4.78746C6.55225 4.78758 4.79344 6.54639 4.79332 8.72496C4.79332 10.9036 6.55218 12.6623 8.73082 12.6625C10.9096 12.6625 12.6683 10.9037 12.6683 8.72496C12.6682 6.54632 10.9095 4.78746 8.73082 4.78746Z"
      fill="currentColor"
    />
  </svg>
);

// ─── Bell ────────────────────────────────────────────────────────────────────

export const BellIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path
      d="M5.26855 9.74994C5.26731 8.86045 5.44213 7.97951 5.78294 7.1579C6.12375 6.33628 6.62381 5.59025 7.25429 4.9628C7.88476 4.33535 8.6332 3.83889 9.45644 3.50204C10.2797 3.16519 11.1615 2.99461 12.0509 3.00013C15.7625 3.02772 18.7312 6.11275 18.7312 9.83468V10.4999C18.7312 13.8577 19.4337 15.8061 20.0524 16.871C20.1191 16.9848 20.1546 17.1142 20.1553 17.246C20.156 17.3779 20.1219 17.5076 20.0565 17.6221C19.991 17.7366 19.8966 17.8318 19.7826 17.8982C19.6686 17.9645 19.5392 17.9996 19.4073 17.9999H4.59173C4.45985 17.9996 4.33038 17.9645 4.2164 17.8981C4.10242 17.8318 4.00795 17.7366 3.94252 17.622C3.8771 17.5075 3.84303 17.3778 3.84376 17.2459C3.84449 17.114 3.87999 16.9846 3.94667 16.8709C4.56573 15.8059 5.26855 13.8575 5.26855 10.4999L5.26855 9.74994Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 18V18.75C9 19.5456 9.31607 20.3087 9.87868 20.8713C10.4413 21.4339 11.2044 21.75 12 21.75C12.7956 21.75 13.5587 21.4339 14.1213 20.8713C14.6839 20.3087 15 19.5456 15 18.75V18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="17" cy="5" r="4" fill="#CE1127" stroke="white" />
  </svg>
);

// ─── BurgerMenu ──────────────────────────────────────────────────────────────

export const BurgerMenuIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-4 h-4", className)}
    {...props}
  >
    <path
      d="M2.66797 3.33398H13.3346"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.66797 8H13.3346"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.66797 12.666H13.3346"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Timelapse ───────────────────────────────────────────────────────────────

export const TimelapseIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-4 h-4", className)}
    {...props}
  >
    <path
      d="M7.99902 1.33301C11.6789 1.33318 14.665 4.32011 14.665 8C14.6649 11.6797 11.6788 14.6658 7.99902 14.666C4.31913 14.666 1.33221 11.6799 1.33203 8C1.33203 4.32 4.31902 1.33301 7.99902 1.33301ZM7.99902 2.66602C5.05236 2.66602 2.66504 5.05333 2.66504 8C2.66521 10.9465 5.05247 13.333 7.99902 13.333C10.9454 13.3328 13.3319 10.9464 13.332 8C13.332 5.05344 10.9455 2.66619 7.99902 2.66602ZM7.99902 4C9.02551 4.00008 10.0453 4.39304 10.8252 5.17285C12.3918 6.73282 12.3919 9.26617 10.832 10.8262C9.26536 12.3862 6.73187 12.3862 5.17188 10.8262L7.99902 8V4Z"
      fill="currentColor"
    />
  </svg>
);

// ─── Star (keeps amber color by default — controllable via className) ─────────

export const StarIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-3 h-3", className)}
    {...props}
  >
    <path
      d="M5.7634 1.14745C5.78531 1.10318 5.81916 1.06591 5.86113 1.03986C5.90309 1.01381 5.9515 1 6.0009 1C6.0503 1 6.09871 1.01381 6.14067 1.03986C6.18264 1.06591 6.21649 1.10318 6.2384 1.14745L7.3934 3.48695C7.46949 3.64093 7.58181 3.77415 7.72071 3.87517C7.85962 3.9762 8.02096 4.042 8.1909 4.06695L10.7739 4.44495C10.8228 4.45204 10.8688 4.47268 10.9066 4.50455C10.9445 4.53641 10.9726 4.57822 10.9879 4.62525C11.0032 4.67228 11.005 4.72265 10.9932 4.77066C10.9814 4.81868 10.9563 4.86242 10.9209 4.89695L9.0529 6.71595C8.92971 6.836 8.83754 6.98419 8.78432 7.14776C8.7311 7.31134 8.71843 7.48539 8.7474 7.65495L9.1884 10.2249C9.19704 10.2739 9.19176 10.3242 9.17315 10.3703C9.15454 10.4163 9.12336 10.4563 9.08317 10.4854C9.04298 10.5146 8.99539 10.5319 8.94583 10.5354C8.89628 10.5388 8.84675 10.5283 8.8029 10.5049L6.4939 9.29095C6.34176 9.21106 6.17249 9.16932 6.00065 9.16932C5.82881 9.16932 5.65954 9.21106 5.5074 9.29095L3.1989 10.5049C3.15507 10.5282 3.1056 10.5386 3.05613 10.5351C3.00665 10.5316 2.95916 10.5142 2.91905 10.4851C2.87894 10.4559 2.84782 10.416 2.82923 10.3701C2.81064 10.3241 2.80533 10.2738 2.8139 10.2249L3.2544 7.65545C3.2835 7.48581 3.27089 7.31165 3.21767 7.14797C3.16445 6.98429 3.0722 6.83602 2.9489 6.71595L1.0809 4.89745C1.0452 4.86296 1.0199 4.81914 1.00788 4.77098C0.995866 4.72282 0.997618 4.67226 1.01294 4.62504C1.02826 4.57783 1.05653 4.53587 1.09454 4.50394C1.13254 4.47201 1.17875 4.4514 1.2279 4.44445L3.8104 4.06695C3.98053 4.0422 4.14209 3.97648 4.28119 3.87544C4.42029 3.77441 4.53275 3.64108 4.6089 3.48695L5.7634 1.14745Z"
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Volt / Lightning ─────────────────────────────────────────────────────────

export const VoltIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-4 h-4", className)}
    {...props}
  >
    <path
      d="M2.66894 9.33377C2.54278 9.3342 2.41909 9.29882 2.31224 9.23175C2.20539 9.16468 2.11976 9.06867 2.06531 8.95487C2.01085 8.84107 1.9898 8.71416 2.00461 8.58887C2.01941 8.46359 2.06946 8.34507 2.14894 8.2471L8.74894 1.4471C8.79845 1.38996 8.86591 1.35134 8.94026 1.33759C9.01461 1.32384 9.09142 1.33578 9.15809 1.37144C9.22476 1.4071 9.27733 1.46437 9.30716 1.53384C9.337 1.60331 9.34233 1.68087 9.32227 1.75377L8.04227 5.7671C8.00453 5.86812 7.99185 5.97678 8.00533 6.08377C8.01881 6.19076 8.05805 6.29289 8.11967 6.38139C8.18129 6.46988 8.26346 6.54211 8.35912 6.59187C8.45479 6.64164 8.5611 6.66745 8.66894 6.6671H13.3356C13.4618 6.66667 13.5855 6.70205 13.6923 6.76912C13.7992 6.83619 13.8848 6.9322 13.9392 7.046C13.9937 7.1598 14.0147 7.28671 13.9999 7.412C13.9851 7.53728 13.9351 7.6558 13.8556 7.75377L7.25561 14.5538C7.2061 14.6109 7.13863 14.6495 7.06429 14.6633C6.98994 14.677 6.91312 14.6651 6.84645 14.6294C6.77978 14.5938 6.72722 14.5365 6.69738 14.467C6.66755 14.3976 6.66222 14.32 6.68227 14.2471L7.96227 10.2338C8.00002 10.1328 8.01269 10.0241 7.99921 9.9171C7.98573 9.81011 7.9465 9.70798 7.88488 9.61948C7.82326 9.53099 7.74109 9.45876 7.64542 9.40899C7.54976 9.35923 7.44344 9.33342 7.33561 9.33377H2.66894Z"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Increase / Trending Up ───────────────────────────────────────────────────

export const IncreaseIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-4 h-4", className)}
    {...props}
  >
    <path
      d="M10.668 4.66797H14.668V8.66797"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.6654 4.66797L8.9987 10.3346L5.66536 7.0013L1.33203 11.3346"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Chevron Left ─────────────────────────────────────────────────────────────

export const ChevronLeftIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path
      d="M15 18L9 12L15 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Chevron Right ────────────────────────────────────────────────────────────

export const ChevronRightIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path
      d="M9 18L15 12L9 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const NextIcon = ChevronRightIcon;

// ─── Facebook (keeps original colors) ────────────────────────────────────────

export const FacebookIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path
      d="M22 12.061C22 6.505 17.523 2 12 2S2 6.505 2 12.061c0 5.022 3.678 9.189 8.438 9.938v-7.03H7.898v-2.908h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12.06h2.773l-.443 2.908h-2.33v7.031C18.323 21.25 22 17.083 22 12.061z"
      fill="#1877F2"
    />
  </svg>
);

// ─── Google (keeps original colors) ──────────────────────────────────────────

export const GoogleIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);
// ─── User ────────────────────────────────────────────────────────────────────

export const UserIcon = ({ className, ...props }: IconProps) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("w-3 h-3", className)}
    {...props}
  >
    <path
      d="M9.80941 10.625C9.80941 8.824 7.80141 7.36 6.00041 7.36C4.19941 7.36 2.19141 8.824 2.19141 10.625M6.00041 5.728C6.57765 5.728 7.13125 5.49869 7.53942 5.09052C7.9476 4.68235 8.17691 4.12874 8.17691 3.5515C8.17691 2.97426 7.9476 2.42066 7.53942 2.01248C7.13125 1.60431 6.57765 1.375 6.00041 1.375C5.42316 1.375 4.86956 1.60431 4.46139 2.01248C4.05322 2.42066 3.82391 2.97426 3.82391 3.5515C3.82391 4.12874 4.05322 4.68235 4.46139 5.09052C4.86956 5.49869 5.42316 5.728 6.00041 5.728Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Flags (wrappers for external SVGs) ──────────────────────────────────────

type FlagIconProps = ComponentProps<"div">;

export const EgyptFlagIcon = ({ className, ...props }: FlagIconProps) => (
  <div
    className={cn("relative overflow-hidden shrink-0", className)}
    {...props}
  >
    <Image
      src="/icons/egypt.svg"
      alt="Egypt Flag"
      fill
      className="object-contain"
    />
  </div>
);

export const USFlagIcon = ({ className, ...props }: FlagIconProps) => (
  <div
    className={cn("relative overflow-hidden shrink-0", className)}
    {...props}
  >
    <Image
      src="/icons/united-states.svg"
      alt="US Flag"
      fill
      className="object-contain"
    />
  </div>
);
