// فایل: packages/builder/src/locales/fa.ts

export const fa = {
  builder: {
    shared: {
      tabs: { structure: "ساختار", style: "استایل", advanced: "پیشرفته" },
      responsive: "تنظیمات ریسپانسیو",
      fields: { 
        cssId: "شناسه CSS (ID)", 
        visibility: "نمایش در دستگاه‌ها",
        width: "عرض (Width)",
        height: "ارتفاع (Height)",
        bgColor: "رنگ پس‌زمینه",
        padding: "فاصله داخلی (Padding)",
        margin: "فاصله خارجی (Margin)",
        borderRadius: "انحنای گوشه‌ها (Radius)",
        borderColor: "رنگ خط",
        borderStyle: "نوع خط",
        borderWidth: "ضخامت حاشیه",
        boxShadow: "سایه (Box Shadow)",
        opacity: "شفافیت",
      },
      options: {
        desktop: "دسکتاپ", laptop: "لپ‌تاپ", tablet: "تبلت", mobile: "موبایل",
        auto: "خودکار", screen: "تمام‌صفحه", custom: "سفارشی", full: "تمام عرض",
        none: "بدون خط", solid: "ساده", dotted: "نقطه‌چین", dashed: "خط‌چین",
        shadowNone: "بدون سایه", shadowSm: "ظریف (sm)", shadowMd: "معمولی (md)", shadowLg: "برجسته (lg)",
        top: "بالا", right: "راست", bottom: "پایین", left: "چپ",
      },
      styleTab: {
        size: "ابعاد (Size)",
        bg: "پس‌زمینه (Background)",
        spacing: "فاصله‌ها (Spacing)",
        border: "حاشیه (Border)",
        effects: "افکت‌ها (Effects)"
      },
      advancedTab: {
        idAndClasses: "شناسه‌ها (ID & Classes)",
        customId: "شناسه CSS (ID)",
        customClasses: "کلاس‌های دلخواه (CSS Classes)",
        zIndex: "ترتیب لایه‌ها (Z-Index)",
        customCss: "کدهای CSS سفارشی",
        customCssHelp: "از کلمه کلیدی 'selector' برای تارگت کردن همین المان استفاده کنید.",
        customCssPlaceholder: "selector {\n  backdrop-filter: blur(10px);\n}\n\nselector:hover {\n  transform: scale(1.05);\n}"
      }
    },
    
    categories: {
      layout: "ساختار و چیدمان", typography: "تایپوگرافی", basic: "المان‌های پایه", interactive: "تعاملی",
    },
    
    section: {
      fields: { direction: "جهت چینش", justify: "تراز افقی" },
      options: { row: "افقی (Row)", col: "عمودی (Column)", start: "شروع", center: "وسط", end: "پایان", between: "فاصله برابر" }
    },
    
    grid: {
      title: "گرید و ستون‌بندی",
      addColumn: "افزودن ستون جدید",
      columnSettings: "تنظیمات ستون",
      layer1: "لایه ۱ (مادر)",
      layer2: "لایه ۲ (ستون)",
      layer3: "چیدمان محتوای این ستون",
      fields: {
        columns: "مدیریت ستون‌ها",
        direction: "جهت چینش کلی",
        wrap: "شکستن خط (Wrap) در",
        colWidth: "عرض ستون در",
        order: "ترتیب (Order) در",
        verticalAlign: "تراز عمودی",
        horizontalAlign: "تراز افقی",
        parentStretch: "تراز عمودی (Stretch)",
      },
      options: {
        stretch: "کشیده (هم‌ارتفاع)",
        start: "راست",
        top: "بالا",
        center: "وسط",
        end: "چپ",
        bottom: "پایین",
        between: "فاصله برابر",
        rowDir: "کنار هم",
        colDir: "زیر هم",
        wrapAuto: "چند خطی اتوماتیک",
        wrapNone: "تک خطی اجباری",
        orderNormal: "معمولی",
        orderFirst: "اولین",
        orderLast: "آخرین",
      }
    },
    heading: {
      options:{
        level:{
          xs:"خیلی کوچک",
          sm:"کوچک",
          md:"متوسط",
          lg:"بزرگ",
          xl:"خیلی بزرگ"
        }
      },
      titleLabel: "متن تیتر",
      alignLabel: "تراز متن",
      levelLabel: "سطح تیتر",
      start: "راست",
      center: "وسط",
      end: "چپ",
      defaultText: "تیتر آزمایشی",
    },
    basicbutton: {
      title: "دکمه",
      fields: {
        text: "متن دکمه",
        href: "لینک (URL)",
        target: "نحوه باز شدن",
        variant: "ظاهر دکمه (Variant)",
        size: "اندازه (Size)",
      },
      options: {
        self: "در همین صفحه",
        blank: "در تب جدید",
        solid: "توپر (Solid)",
        outline: "حاشیه‌دار (Outline)",
        ghost: "نامرئی (Ghost)",
        link: "متن لینک",
        sm: "کوچک",
        md: "متوسط",
        lg: "بزرگ"
      }
    },
  }
};