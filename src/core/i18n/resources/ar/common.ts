const common = {
  loading: "جاري التحميل...",
  error: "حدث خطأ ما",
  retry: "حاول مرة أخرى",
  language: "اللغة",
  arabic: "العربية",
  english: "English",
  nav: {
    home: "الرئيسية",
    courses: "الكورسات",
    blog: "المدونة",
    about: "من نحن",
    contact: "تواصل معنا",
    profile: "الملف الشخصي",
    myCourses: "كورساتي",
    favorites: "",
    settings: "الإعدادات",
    shortcuts: "اختصارات لوحة المفاتيح",
    companyProfile: "ملف الشركة",
    team: "الفريق",
    invite: "دعوة الزملاء",
    changelog: "سجل التغييرات",
    community: "مجتمع Slack",
    api: "واجهة البرمجة (API)",
    support: "الدعم",
  },
  search: {
    placeholder: "ابحث عن الكورسات...",
  },
  notifications: {
    title: "التنبيهات",
    empty: "لا توجد تنبيهات",
    emptyDesc: "ستظهر التنبيهات الخاصة بك هنا فور وصولها",
    viewAll: "عرض الكل",
    markAllRead: "تحديد الكل كمقروء",
  },

  categories: {
    all: "الكل",
    title: "جميع الفئات",
  },
  auth: {
    login: "تسجيل الدخول",
    signUp: "حساب جديد",
    logout: "تسجيل الخروج",
    // Login form
    loginTitle: "تسجيل الدخول",
    loginDescription:
      "أهلاً بعودتك! سجّل دخولك للوصول إلى كورساتك ومحتواك المفضل",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    passwordLabel: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    rememberMe: "تذكرني",
    forgotPassword: "نسيت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    orLoginWith: "أو سجّل دخولك عبر",
    signInFacebook: "دخول عبر فيسبوك",
    signInGoogle: "دخول عبر جوجل",
    noAccount: "ليس لديك حساب؟",
    signUpLink: "إنشاء حساب",
    login_success: "تم تسجيل الدخول بنجاح",
    login_failed: "فشل تسجيل الدخول، يرجى التحقق من البيانات",
    register_success: "تم إنشاء الحساب بنجاح، يرجى تفعيل البريد الإلكتروني",
    register_failed: "فشل إنشاء الحساب، يرجى المحاولة مرة أخرى",
    verification_success: "تم تفعيل الحساب بنجاح",
    verification_failed: "كود التحقق غير صحيح",
    // SignUp form
    signUpTitle: "إنشاء حساب جديد",
    signUpDescription: "سجل الآن وانضم إلينا لتبدأ رحلتك التعليمية المتميزة",
    nameLabel: "الاسم",
    namePlaceholder: "أدخل اسمك",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "أدخل رقم هاتفك",
    confirmPasswordLabel: "تأكيد كلمة المرور",
    confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
    agreeTerms: "أوافق على",
    termsLink: "الشروط والأحكام",
    privacyLink: "سياسة الخصوصية",
    and: "و",
    register: "إنشاء حساب",
    alreadyHaveAccount: "لديك حساب بالفعل؟",
    // Forgot Password form
    forgotPasswordTitle: "نسيت كلمة المرور",
    forgotPasswordDescription:
      "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور",
    sendResetEmail: "إرسال رابط استعادة المرور",
    backToSignIn: "العودة لتسجيل الدخول",
    // OTP step
    checkGmail: "تحقق من بريدك الإلكتروني",
    otpSentTo: "تم إرسال كود التحقيق إلى",
    confirmCode: "تأكيد الكود",
    // Success step
    passwordChangedSuccess: "تم تحديث كلمة المرور بنجاح",
    pressConfirmToChange: "يرجى تسجيل الدخول مرة أخرى بكلمة المرور الجديدة",
    // Reset step
    resetPasswordTitle: "إعادة تعيين كلمة المرور",
    newPasswordLabel: "كلمة المرور الجديدة",
    retypePasswordLabel: "تأكيد كلمة المرور الجديدة",
    changePassword: "تغيير كلمة المرور",
    loginNow: "سجل دخولك الآن",
    session_expired: "انتهت صلاحية جلستك. يرجى تسجيل الدخول مرة أخرى.",
  },
  validation: {
    email: {
      required: "البريد الإلكتروني مطلوب",
      invalid: "يرجى إدخال بريد إلكتروني صحيح",
    },
    password: {
      required: "كلمة المرور مطلوبة",
      minLength: "يجب أن تكون كلمة المرور 8 أحرف على الأقل",
    },
    name: {
      required: "الاسم مطلوب",
      minLength: "يجب أن يكون الاسم حرفين على الأقل",
    },
    confirmPassword: {
      required: "يرجى تأكيد كلمة المرور",
      mismatch: "كلمتا المرور غير متطابقتين",
    },
    terms: {
      required: "يجب الموافقة على الشروط والأحكام",
    },
    otp: {
      length: "يجب أن يتكون الكود من 6 أرقام",
      invalid: "الكود يجب أن يحتوي على أرقام فقط",
    },
    phone: {
      required: "رقم الهاتف مطلوب",
      minLength: "يجب أن يكون رقم الهاتف 10 أرقام على الأقل",
    },
  },
  currency: "ج.م",
  footer: {
    quickLinks: "روابط سريعة",
    ourCategories: "تصنيفاتنا",
    support: "الدعم",
    home: "الرئيسية",
    courses: "الكورسات",
    blog: "المدونة",
    aboutUs: "من نحن",
    contactUs: "تواصل معنا",
    helpCenter: "مركز المساعدة",
    faqs: "الأسئلة الشائعة",
    privacyPolicy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    aboutText:
      "Upgrade هي منصة تعليمية عبر الإنترنت تساعد الطلاب على بناء مهارات العالم الحقيقي من خلال دورات عملية.",
    copyright: "© 2026 Upgrade. جميع الحقوق محفوظة.",
    categories: {
      civil: "الهندسة المدنية",
      arch: "الهندسة المعمارية",
      elec: "الهندسة الكهربائية",
      mech: "الهندسة الميكانيكية",
      comm: "هندسة الاتصالات",
      mecha: "هندسة الميكاترونكس",
      petro: "هندسة البترول",
      aviat: "هندسة الطيران",
      agri: "الهندسة الزراعية",
    },
  },
  notFound: {
    title: "أوبس!",
    subtitle: "هذه الصفحة غير موجودة بعد",
    description:
      "يحدث خطأ 'Error 404' عندما لا يتم العثور على الصفحة—تأكد من صحة الروابط وتحديثها. بالنسبة للصفحات المحذوفة، قم بإعداد عمليات إعادة التوجيه 301 لتوجيه الزوار لمكان آخر. قم بتحديث خريطة الموقع وسجلات الخادم لتجنب مشكلات الفهرسة وإبلاغ محركات البحث.",
    backBtn: "إرسال مراجعة",
  },
  faq: {
    hero: {
      title: "كيف يمكننا مساعدتك على التعلم بشكل أفضل؟",
      subtitle:
        "إجابات سريعة لمساعدتك في التسجيل والتعلم وتتبع التقدم والنجاح بثقة.",
      cta: "اعرف المزيد",
    },
    section: {
      title: "الأسئلة الشائعة",
      subtitle:
        "هي صفحة على الموقع تقدم إجابات سريعة لأسئلة العملاء. الفكرة هي الحفاظ على الإجابات قصيرة ومباشرة حتى يجد الأشخاص المعلومات بسرعة.",
    },
  },
};

export default common;
