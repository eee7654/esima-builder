import React from "react";
import { cn } from "./cn";
import { AdvancedConfig } from "@/types/advanced";

export const parseAdvanced = (config: AdvancedConfig, puckBlockId: string) => {
  // ۱. ساخت کلاس یونیک برای این بلاک
  const uniqueClass = `puck-elem-${puckBlockId}`;

  // ۲. جایگزین کردن کلمه 'selector' با کلاس یونیک در کدهای CSS کاربر
  let compiledCss = null;
  if (config.customCss && config.customCss.trim() !== "") {
    // از Regex استفاده می‌کنیم تا تمام کلمات selector تغییر کنند
    const parsedCode = config.customCss.replace(/selector/g, `.${uniqueClass}`);
    
    // کدهای CSS را داخل یک تگ style قرار می‌دهیم
    compiledCss = React.createElement("style", {
      dangerouslySetInnerHTML: { __html: parsedCode }
    });
  }

  // ۳. مدیریت ریسپانسیو
  const getVisibilityClasses = (visibleOn: string[] = []) => {
    if (visibleOn.length === 0) return "hidden";
    return [
      visibleOn.includes("mobile") ? "flex" : "hidden",
      visibleOn.includes("tablet") ? "md:flex" : "md:hidden",
      visibleOn.includes("laptop") ? "lg:flex" : "lg:hidden",
      visibleOn.includes("desktop") ? "xl:flex" : "xl:hidden",
    ].join(" ");
  };

  // ۴. جمع‌آوری تمام کلاس‌های پیشرفته
  const advancedClasses = cn(
    uniqueClass, // حتماً کلاس یونیک را می‌دهیم تا CSS سفارشی کار کند
    config.customClasses,
    config.zIndex !== "auto" && config.zIndex,
    getVisibilityClasses(config.visibleOn)
  );

  return {
    advancedClasses,
    CustomStyleTag: compiledCss,
    htmlId: config.htmlId || undefined // اگر خالی بود undefined می‌دهیم تا id الکی در DOM نسازد
  };
};