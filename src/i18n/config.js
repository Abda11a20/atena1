import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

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
      "categories": "Categories"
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
      "categories": "فئات"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
