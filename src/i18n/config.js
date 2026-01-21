import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Language storage key
const LANGUAGE_KEY = 'atena-language';

// Get saved language or default to 'en'
const getSavedLanguage = () => {
  try {
    return localStorage.getItem(LANGUAGE_KEY) || 'en';
  } catch {
    return 'en';
  }
};

// Simple translation resources for now. 
// We will separate these into JSON files later if they grow large.
const resources = {
  en: {
    translation: {
      "welcome": "Welcome to Atena",
      "search_placeholder": "Search for products...",
      "login": "Login",
      "signup": "Sign Up",
      "cart": "Cart",
      "products": "Products",
      "categories": "Categories",
      "orders": "Orders",
      "admin": "Admin",
      "profile": "My Account",
      "settings": "Settings",
      "logout": "Logout",
      "darkMode": "Dark Mode",
      "lightMode": "Light Mode"
    }
  },
  ar: {
    translation: {
      "welcome": "مرحبًا بكم في أتينا",
      "search_placeholder": "ابحث عن المنتجات...",
      "login": "تسجيل دخول",
      "signup": "إنشاء حساب",
      "cart": "عربة التسوق",
      "products": "منتجات",
      "categories": "فئات",
      "orders": "الطلبات",
      "admin": "لوحة التحكم",
      "profile": "حسابي",
      "settings": "الإعدادات",
      "logout": "تسجيل خروج",
      "darkMode": "الوضع الداكن",
      "lightMode": "الوضع الفاتح"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getSavedLanguage(),
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

