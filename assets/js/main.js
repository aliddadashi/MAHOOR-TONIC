"use strict";

const translations = {
  fa: {
    skip: "رفتن به محتوای اصلی",
    "home-link": "ماهور تونیک، صفحه اصلی",
    settings: "تنظیمات زبان",
    language: "زبان",
    brand: "MAHOOR TONIC",
    gallery: "گالری ماهور",
    "intro-title": "ترکیبی از عصاره‌های گیاهی ارزشمند",
    "intro-claim": "تقویت‌کننده، محرک رشد و کاهش ریزش مو",
    "open-image": "نمایش تصویر تونیک مو ماهور",
    logo: "لوگوی ماهور",
    "photo-1": "تونیک مو ماهور در بسته‌بندی",
    "photo-2": "نمای نزدیک از بطری تونیک مو ماهور",
    "photo-3": "بطری‌های تونیک مو ماهور",
    "photo-4": "تونیک مو ماهور در کنار جعبه",
    "photo-5": "معرفی تصویری محصول و عصاره‌های گیاهی ماهور",
    "information-image": "تصویر اصلی اطلاعات رسمی محصول ماهور",
    "ingredients-kicker": "عصاره‌های گیاهی",
    "ingredients-title": "ترکیبی از عصاره‌های گیاهی ارزشمند",
    "product-claim": "تقویت‌کننده، محرک رشد و کاهش ریزش مو",
    "ingredients-list": "عصاره‌های گیاهی",
    "features-title": "ویژگی‌های محصول",
    "feature-protect": "محافظت از مو",
    "feature-growth": "افزایش رشد مو",
    "feature-nourish": "تغذیه عمیق مو",
    "feature-roots": "تقویت ریشه مو",
    "usage-kicker": "روش مصرف",
    "usage-title": "روش مصرف تونیک",
    "usage-step-1": "هفته‌ای سه بار، چند قطره از تونیک را روی پوست سر بریزید و با نوک انگشتان به‌آرامی ماساژ دهید تا تونیک به‌خوبی روی پوست سر پخش شود.",
    "usage-step-2": "مدت زمان مکث تونیک روی پوست سر بین ۳۰ دقیقه تا ۸ ساعت است. پس از پایان این مدت، موهای خود را با آب و شامپو به‌خوبی بشویید.",
    "qr-kicker": "نشانی وب‌سایت",
    "qr-title": "ماهور، همراه شما",
    "qr-instructions": "برای بازکردن وب‌سایت، کد را با دوربین گوشی اسکن کنید.",
    "qr-download": "دریافت کد QR باکیفیت",
    "qr-view": "مشاهده کد QR وب‌سایت",
    "qr-alt": "کد QR نشانی رسمی وب‌سایت ماهور",
    footer: "MAHOOR TONIC",
    lightbox: "نمایش تصویر محصول",
    close: "بستن تصویر"
  },
  en: {
    skip: "Skip to main content",
    "home-link": "MAHOOR TONIC home",
    settings: "Language settings",
    language: "Language",
    brand: "MAHOOR TONIC",
    gallery: "MAHOOR gallery",
    "intro-title": "A blend of valuable plant extracts",
    "intro-claim": "Strengthens, stimulates hair growth, and reduces hair loss",
    "open-image": "View MAHOOR hair tonic image",
    logo: "MAHOOR logo",
    "photo-1": "MAHOOR hair tonic and packaging",
    "photo-2": "Close-up of the MAHOOR hair tonic bottle",
    "photo-3": "MAHOOR hair tonic bottles",
    "photo-4": "MAHOOR hair tonic beside its box",
    "photo-5": "MAHOOR product and plant extracts",
    "information-image": "Original official MAHOOR product information image",
    "ingredients-kicker": "Plant extracts",
    "ingredients-title": "A blend of valuable plant extracts",
    "product-claim": "Strengthens, stimulates hair growth, and reduces hair loss",
    "ingredients-list": "Plant extracts",
    "features-title": "Product features",
    "feature-protect": "Hair protection",
    "feature-growth": "Increased hair growth",
    "feature-nourish": "Deep hair nourishment",
    "feature-roots": "Hair root strengthening",
    "usage-kicker": "How to use",
    "usage-title": "How to use the tonic",
    "usage-step-1": "Three times a week, apply several drops of the tonic to the scalp and gently massage with your fingertips until the tonic is evenly distributed across the scalp.",
    "usage-step-2": "Leave the tonic on the scalp for 30 minutes to 8 hours. At the end of this period, thoroughly wash your hair with water and shampoo.",
    "qr-kicker": "Website",
    "qr-title": "MAHOOR, with you",
    "qr-instructions": "Scan the code with your phone camera to open the website.",
    "qr-download": "Download high-resolution QR code",
    "qr-view": "View website QR code",
    "qr-alt": "QR code for the official MAHOOR website",
    footer: "MAHOOR TONIC",
    lightbox: "Product image viewer",
    close: "Close image"
  }
};

const languageSelect = document.querySelector("#language-select");

function setLanguage(language, persist = false) {
  const locale = translations[language] ? language : "fa";
  const strings = translations[locale];
  document.documentElement.lang = locale === "fa" ? "fa" : "en";
  document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  document.title = locale === "fa" ? "MAHOOR TONIC | ماهور" : "MAHOOR TONIC";
  document.querySelector('meta[name="description"]').content = strings["intro-title"];

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", strings[element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = strings[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
    element.textContent = element.dataset[locale];
  });
  languageSelect.value = locale;

  if (persist) {
    try {
      localStorage.setItem("mahoor-language", locale);
    } catch (error) {
      console.warn("Could not save the language preference.", error);
    }
  }
}

let savedLanguage = "fa";
try {
  savedLanguage = localStorage.getItem("mahoor-language") || "fa";
} catch (error) {
  console.warn("Could not read the saved language preference.", error);
}
setLanguage(savedLanguage);
languageSelect.addEventListener("change", () => setLanguage(languageSelect.value, true));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const introScreen = document.querySelector(".intro-screen");
window.setTimeout(() => {
  introScreen.classList.add("is-hiding");
  window.setTimeout(() => {
    introScreen.remove();
    document.documentElement.classList.remove("intro-pending");
  }, 800);
}, 3000);
