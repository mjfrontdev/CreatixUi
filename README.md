# Creatix Agency - Vue.js Website

یک وب‌سایت مدرن برای آژانس خلاق Creatix با استفاده از Vue 3، Tailwind CSS و Iconly.

## ویژگی‌ها

- ✨ طراحی مدرن و ریسپانسیو
- 🎨 استفاده از Tailwind CSS برای استایل‌دهی
- 📱 کاملاً ریسپانسیو با Flexbox و Grid
- 🎭 انیمیشن‌های نرم و جذاب
- 🎯 آیکون‌های انیمیشنی از Iconly
- ⚡ ساخته شده با Vite برای سرعت بالا

## نصب و راه‌اندازی

### پیش‌نیازها

- Node.js (نسخه 16 یا بالاتر)
- npm یا yarn

### مراحل نصب

1. نصب وابستگی‌ها:

```bash
npm install
```

2. اجرای پروژه در حالت توسعه:

```bash
npm run dev
```

3. ساخت نسخه production:

```bash
npm run build
```

4. پیش‌نمایش نسخه production:

```bash
npm run preview
```

## ساختار پروژه

```
prj1/
├── src/
│   ├── components/
│   │   ├── Header.vue          # هدر و منوی ناوبری
│   │   ├── HeroSection.vue     # بخش اصلی (Hero)
│   │   ├── StatisticsSection.vue  # بخش آمار
│   │   ├── IdeasSection.vue   # بخش ایده‌ها
│   │   ├── ServicesSection.vue # بخش خدمات
│   │   ├── InnovateSection.vue # بخش Innovate
│   │   ├── TeamSection.vue    # بخش تیم
│   │   ├── TestimonialsSection.vue # بخش نظرات
│   │   ├── ProjectTagsSection.vue # بخش تگ‌های پروژه
│   │   ├── ContactSection.vue  # بخش تماس
│   │   └── Footer.vue          # فوتر
│   ├── App.vue                 # کامپوننت اصلی
│   ├── main.js                 # نقطه ورود
│   └── style.css              # استایل‌های کلی
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## تکنولوژی‌های استفاده شده

- **Vue 3**: فریمورک JavaScript
- **Tailwind CSS**: فریمورک CSS utility-first
- **Vite**: ابزار ساخت و توسعه
- **vue-iconly**: پکیج آیکون‌های انیمیشنی

## استفاده از آیکون‌ها

این پروژه از پکیج [vue-iconly](https://github.com/hasan-ahani/vue-iconly) استفاده می‌کند:

```vue
<iconly name="icon-name" type="bold" class="w-5 h-5" />
```

انواع مختلف آیکون:
- `bold`
- `bulk`
- `light`
- `outline`
- `broken`
- `two-tone`

## کلاس‌های سفارشی Tailwind

- `btn-primary`: دکمه اصلی با رنگ سبز
- `btn-secondary`: دکمه ثانویه
- `section-padding`: پدینگ استاندارد برای بخش‌ها
- `container-custom`: کانتینر با عرض حداکثر

## انیمیشن‌ها

انیمیشن‌های سفارشی در `tailwind.config.js` تعریف شده‌اند:
- `fade-in`: محو شدن
- `slide-up`: اسلاید به بالا
- `slide-in-left`: اسلاید از چپ
- `slide-in-right`: اسلاید از راست
- `pulse-slow`: پالس آهسته

## توسعه

برای توسعه بیشتر:

1. کامپوننت‌های جدید را در پوشه `src/components/` اضافه کنید
2. استایل‌های سفارشی را در `src/style.css` یا `tailwind.config.js` اضافه کنید
3. از کلاس‌های Tailwind برای ریسپانسیو استفاده کنید

## لایسنس

MIT

