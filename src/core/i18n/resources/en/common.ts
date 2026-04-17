const common = {
  loading: "Loading...",
  error: "Something went wrong",
  retry: "Try again",
  language: "Language",
  arabic: "العربية",
  english: "English",
  nav: {
    home: "Home",
    courses: "Courses",
    blog: "Blog",
    about: "About",
    contact: "Contact Us",
    profile: "Profile",
    myCourses: "My Courses",
    favorites: "",
    settings: "Settings",
    shortcuts: "Keyboard shortcuts",
    companyProfile: "Company profile",
    team: "Team",
    invite: "Invite colleagues",
    changelog: "Changelog",
    community: "Slack Community",
    api: "API",
    support: "Support",
  },
  search: {
    placeholder: "Search for courses...",
  },
  notifications: {
    title: "Notifications",
    empty: "No notifications",
    emptyDesc: "Your notifications will appear here once they arrive",
    viewAll: "View All",
    markAllRead: "Mark all as read",
  },

  categories: {
    all: "All",
    title: "All Categories",
  },
  auth: {
    login: "Login",
    signUp: "Sign Up",
    logout: "Logout",
    // Login form
    loginTitle: "Login",
    loginDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi lobortis maximus",
    emailLabel: "Email",
    emailPlaceholder: "Enter your email",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter Your Password",
    rememberMe: "Remember me",
    forgotPassword: "Forget Password?",
    signIn: "Sign in",
    orLoginWith: "Or login with",
    signInFacebook: "Sign In with Facebook",
    signInGoogle: "Sign In with Google",
    noAccount: "Don't have an account?",
    signUpLink: "sign up",
    login_success: "Logged in successfully",
    login_failed: "Login failed, please check your credentials",
    register_success: "Account created successfully, please verify your email",
    register_failed: "Registration failed, please try again",
    verification_success: "Account verified successfully",
    verification_failed: "Invalid verification code",
    // SignUp form
    signUpTitle: "Create New Account",
    signUpDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi lobortis maximus",
    nameLabel: "Name",
    namePlaceholder: "Enter your Name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter your phone number",
    confirmPasswordLabel: "Password",
    confirmPasswordPlaceholder: "Re- Enter your Password",
    agreeTerms: "I agree to",
    termsLink: "Terms and Conditions",
    privacyLink: "Privacy Policy",
    and: "and",
    register: "Register",
    alreadyHaveAccount: "Already have an account?",
    // Forgot Password form
    forgotPasswordTitle: "Forget Password",
    forgotPasswordDescription:
      "Enter your email and we'll send you a password reset link",
    sendResetEmail: "Send Reset Email",
    backToSignIn: "Back to Sign in",
    // OTP step
    checkGmail: "Check Your Gmail",
    otpSentTo: "The Otp has been sent",
    confirmCode: "Confirm Code",
    // Success step
    passwordChangedSuccess: "Password Updated Successfully",
    pressConfirmToChange: "Please Login again with Your New Password",
    // Reset step
    resetPasswordTitle: "Reset Password",
    newPasswordLabel: "New Password",
    retypePasswordLabel: "Retype New Password",
    changePassword: "Change Password",
    loginNow: "Login Now",
    session_expired: "Your session has expired. Please log in again.",
  },
  validation: {
    email: {
      required: "Email is required",
      invalid: "Please enter a valid email address",
    },
    password: {
      required: "Password is required",
      minLength: "Password must be at least 8 characters",
    },
    name: {
      required: "Name is required",
      minLength: "Name must be at least 2 characters",
    },
    confirmPassword: {
      required: "Please confirm your password",
      mismatch: "Passwords do not match",
    },
    terms: {
      required: "You must agree to the Terms and Conditions",
    },
    otp: {
      length: "OTP must be exactly 6 digits",
      invalid: "OTP must contain only numbers",
    },
    phone: {
      required: "Phone number is required",
      minLength: "Phone number must be at least 10 digits",
    },
  },
  currency: "EGP",
  footer: {
    quickLinks: "Quick Links",
    ourCategories: "Our Categories",
    support: "Support",
    home: "Home",
    courses: "Courses",
    blog: "Blog",
    aboutUs: "About Us",
    contactUs: "Contact Us",
    helpCenter: "Help Center",
    faqs: "FAQs",
    privacyPolicy: "Privacy Policy",
    terms: "Terms & Conditions",
    aboutText:
      "Upgrade is an online learning platform helping students build real-world skills through practical courses.",
    copyright: "© 2026 Upgrade. All rights reserved.",
    categories: {
      civil: "Civil Engineering",
      arch: "Architectural Engineering",
      elec: "Electrical Engineering",
      mech: "Mechanical Engineering",
      comm: "Communications Engineering",
      mecha: "Mechatronics Engineering",
      petro: "Petroleum Engineering",
      aviat: "Aviation Engineering",
      agri: "Agricultural Engineering",
    },
  },
  notFound: {
    title: "OOPS!",
    subtitle: "This page is yet to exist",
    description:
      "An 'Error 404' occurs when a page is not found—ensure URLs are correct and links are updated. For removed pages, set up 301 redirects to guide visitors elsewhere. Update your sitemap and server logs to avoid indexing issues and inform search engines.",
    backBtn: "Submit Review",
  },
  faq: {
    hero: {
      title: "HOW CAN WE HELP YOU LEARN BETTER?",
      subtitle:
        "Quick answers to help you enroll, learn, track progress, and succeed with confidence.",
      cta: "Learn More",
    },
    section: {
      title: "Frequently-asked questions",
      subtitle:
        "It stands for frequently-asked questions, and it's a page on a website that gives quick answers to customer questions. The idea is to keep the answers short and direct so that people find info quickly.",
    },
  },
};

export default common;
