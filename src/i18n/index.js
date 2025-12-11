import { ref, computed } from 'vue'

const currentLanguage = ref('en')

const translations = {
  en: {
    nav: {
      about: 'About Us',
      services: 'Services',
      projects: 'Projects',
      reviews: 'Reviews'
    },
    hero: {
      title: 'Empowering Brands Through Creative Solutions',
      description: 'From web development to branding, we deliver innovative strategies that elevate your brand and drive growth. Let\'s create something exceptional together.',
      cta: 'Innovate Your Brand',
      startProject: 'Start Your Project',
      collaborate: 'Let\'s Collaborate',
      experience: 'Years Experience'
    },
    stats: {
      company: 'Company',
      yearsExp: 'Years Exp.',
      hours: 'Hours of Digital',
      revenue: 'In Tracked Revenue'
    },
    ideas: {
      title: 'Turning Ideas Into Masterpieces',
      description: 'We may be a compact team, but our creativity knows no bounds. By staying agile and working hand-in-hand with our clients, we transform ideas into cutting-edge designs that make a lasting impression.',
      creativeAgency: 'A CREATIVE DESIGN AGENCY',
      innovativeIdeas: 'Innovative Ideas'
    },
    services: {
      title: 'Our Services',
      description: 'We offer a range of creative and digital services designed to help your brand stand out.',
      seeHow: 'See how we work',
      meetExpert: 'Meet our expert',
      question1: 'Ever wondered how design magic happens?',
      question2: 'Looking for design experts who can bring your vision to life?'
    },
    innovate: {
      text: 'Innovate + Inspire + Create'
    },
    team: {
      title: 'Meet the Team'
    },
    testimonials: {
      testimonial1: {
        name: 'Alan Baker',
        company: 'CEO, TechCorp',
        text: 'Creatix transformed our brand identity completely. Their creative approach and attention to detail exceeded our expectations.'
      },
      testimonial2: {
        name: 'Maria Garcia',
        company: 'Founder, DesignStudio',
        text: 'Working with Creatix was a game-changer. They delivered innovative solutions that helped us stand out in the market.'
      }
    },
    contact: {
      title: 'Get in Touch Today!',
      description: 'Let\'s transform your ideas into exceptional digital experiences. Fill out the form below and we\'ll get back to you shortly.',
      emailPlaceholder: 'Enter your email',
      send: 'Send',
      success: 'Thank you! We\'ll contact you at'
    },
    footer: {
      description: 'Empowering brands through creative solutions. We deliver innovative strategies that elevate your brand and drive growth.',
      company: 'Company',
      support: 'Support',
      products: 'Products',
      newsletter: 'Subscribe to our Newsletter',
      subscribe: 'Subscribe',
      copyright: 'Creatix. All rights reserved.',
      newsletterSuccess: 'Thank you for subscribing! We\'ll send updates to'
    }
  },
  fa: {
    nav: {
      about: 'درباره ما',
      services: 'خدمات',
      projects: 'پروژه‌ها',
      reviews: 'نظرات'
    },
    hero: {
      title: 'توانمندسازی برندها از طریق راه‌حل‌های خلاقانه',
      description: 'از توسعه وب تا برندینگ، ما استراتژی‌های نوآورانه‌ای ارائه می‌دهیم که برند شما را ارتقا می‌دهد و رشد را به همراه می‌آورد. بیایید با هم چیزی استثنایی خلق کنیم.',
      cta: 'برند خود را نوآوری کنید',
      startProject: 'پروژه خود را شروع کنید',
      collaborate: 'بیایید همکاری کنیم',
      experience: 'سال تجربه'
    },
    stats: {
      company: 'شرکت',
      yearsExp: 'سال تجربه',
      hours: 'ساعت دیجیتال',
      revenue: 'درآمد ردیابی شده'
    },
    ideas: {
      title: 'تبدیل ایده‌ها به شاهکارها',
      description: 'ما ممکن است یک تیم فشرده باشیم، اما خلاقیت ما حد و مرزی نمی‌شناسد. با چابک ماندن و همکاری دست به دست با مشتریانمان، ایده‌ها را به طراحی‌های پیشرفته تبدیل می‌کنیم که تأثیر ماندگاری برجای می‌گذارند.',
      creativeAgency: 'یک آژانس طراحی خلاق',
      innovativeIdeas: 'ایده‌های نوآورانه'
    },
    services: {
      title: 'خدمات ما',
      description: 'ما طیف وسیعی از خدمات خلاقانه و دیجیتال را ارائه می‌دهیم که برای کمک به برجسته شدن برند شما طراحی شده‌اند.',
      seeHow: 'ببینید چگونه کار می‌کنیم',
      meetExpert: 'با متخصص ما آشنا شوید',
      question1: 'آیا تا به حال فکر کرده‌اید که جادوی طراحی چگونه اتفاق می‌افتد؟',
      question2: 'به دنبال متخصصان طراحی هستید که بتوانند دیدگاه شما را به واقعیت تبدیل کنند؟'
    },
    innovate: {
      text: 'نوآوری + الهام + خلق'
    },
    team: {
      title: 'با تیم ما آشنا شوید'
    },
    testimonials: {
      testimonial1: {
        name: 'آلن بیکر',
        company: 'مدیرعامل، تک‌کورپ',
        text: 'Creatix هویت برند ما را به طور کامل متحول کرد. رویکرد خلاقانه و توجه به جزئیات آن‌ها فراتر از انتظارات ما بود.'
      },
      testimonial2: {
        name: 'ماریا گارسیا',
        company: 'بنیان‌گذار، دیزاین‌استودیو',
        text: 'همکاری با Creatix یک تغییر بازی بود. آن‌ها راه‌حل‌های نوآورانه‌ای ارائه دادند که به ما کمک کرد در بازار برجسته شویم.'
      }
    },
    contact: {
      title: 'همین امروز با ما تماس بگیرید!',
      description: 'بیایید ایده‌های شما را به تجربیات دیجیتال استثنایی تبدیل کنیم. فرم زیر را پر کنید و ما به زودی با شما تماس خواهیم گرفت.',
      emailPlaceholder: 'ایمیل خود را وارد کنید',
      send: 'ارسال',
      success: 'متشکریم! ما با شما در'
    },
    footer: {
      description: 'توانمندسازی برندها از طریق راه‌حل‌های خلاقانه. ما استراتژی‌های نوآورانه‌ای ارائه می‌دهیم که برند شما را ارتقا می‌دهد و رشد را به همراه می‌آورد.',
      company: 'شرکت',
      support: 'پشتیبانی',
      products: 'محصولات',
      newsletter: 'عضویت در خبرنامه ما',
      subscribe: 'عضویت',
      copyright: 'Creatix. تمامی حقوق محفوظ است.',
      newsletterSuccess: 'متشکریم از عضویت شما! ما به'
    }
  }
}

export function useI18n() {
  const t = computed(() => translations[currentLanguage.value])
  const locale = computed(() => currentLanguage.value)
  
  const setLanguage = (lang) => {
    currentLanguage.value = lang
    localStorage.setItem('language', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
  }
  
  // Initialize on load
  if (typeof document !== 'undefined') {
    const savedLang = localStorage.getItem('language') || 'en'
    setLanguage(savedLang)
  }
  
  return {
    t,
    locale,
    setLanguage
  }
}

