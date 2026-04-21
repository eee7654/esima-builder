// فایل: packages/builder/src/components/Editor.tsx
import React, { useMemo } from "react";
import { Puck } from "@measured/puck";
import type { Config, Viewport } from "@measured/puck"; // اضافه کردن تایپ Config
import "@measured/puck/puck.css";
import '@/styles/overrides.css'
import { createBuilderConfig } from "@/config";
import { Smartphone, Tablet, Monitor, LaptopMinimal } from "lucide-react";

// تعریف پراپ‌هایی که از پنل اسیما دریافت می‌کنیم
interface EditorProps {
  initialData: any;
  onPublish: (data: any) => void;
  lang?: string;
  dictionary?: any;
  dir?: 'rtl' | 'ltr';
  theme?: string;
  extraConfig?: Partial<Config<any>>;
  viewports?: Viewport
}

const tailwindViewports = [
  {
    width: 1280, // xl
    height: "auto",
    label: "دسکتاپ (xl)",
    icon: <Monitor size={18} />,
  },
  {
    width: 1024, // lg
    height: "auto",
    label: "لپ‌تاپ (lg)",
    icon: <LaptopMinimal size={18} />,
  },
  {
    width: 768, // md
    height: "auto",
    label: "تبلت (md)",
    icon: <Tablet size={18} />,
  },
  {
    width: 375, // base (کمتر از sm)
    height: "auto",
    label: "موبایل",
    icon: <Smartphone size={18} />,
  },
];

export const PuckEditor: React.FC<EditorProps> = ({ 
  initialData, 
  onPublish, 
  lang, 
  theme,
  dir,
  dictionary,
  extraConfig 
}) => {
  
  const finalConfig = useMemo(() => {
    const coreConfig = createBuilderConfig(lang, dictionary);
    if (!extraConfig) return coreConfig;
    return {
      ...coreConfig,
      components: { ...coreConfig.components, ...(extraConfig.components || {}) },
      categories: { ...coreConfig.categories, ...(extraConfig.categories || {}) },
    };
  }, [dictionary, extraConfig]);

  return (
    <div className={`esima-builder-root ${dir === 'rtl' ? 'is-rtl' : 'is-ltr'}`}>
      <Puck
        config={finalConfig as Config<any>}
        data={initialData || {}}
        onPublish={onPublish}
        viewports={tailwindViewports}
      />
    </div>
  );
};