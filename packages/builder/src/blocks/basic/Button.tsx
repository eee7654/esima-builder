import { type ComponentConfig } from "@measured/puck";
import { Input, Select, Radio } from "antd";

import { defaultBaseSettings } from "@/types/base";
import { FieldsTab } from "@/components/ui/FieldsTabs";
import { StyleTab } from "@/components/ui/StyleTab";
import { AdvancedTab } from "@/components/ui/AdvancedTab";
import { parseStyles } from "@/utils/styleParser";
import { parseAdvanced } from "@/utils/advancedParser";
import { cn } from "@/utils/cn";
import { BasicButtonProps } from "@/types/blocks/basic/button";


export const createBasicButtonBlock = (t: any): ComponentConfig<BasicButtonProps> => ({
  defaultProps: {
    settings: {
      ...defaultBaseSettings,
      text: "کلیک کنید",
      href: "#",
      target: "_self",
      variant: "solid",
      size: "md",
      styles: {
        ...defaultBaseSettings.styles,
        backgroundColor: "#3b82f6",
        padding: { top: "12px", right: "24px", bottom: "12px", left: "24px", isLinked: false },
        borderRadius: { top: "8px", right: "8px", bottom: "8px", left: "8px", isLinked: true },
      }
    },
  },

  fields: {
    settings: {
      type: "custom",
      render: ({ value, onChange }) => (
        <FieldsTab
          t={t}
          structure={
            <div className="flex flex-col gap-4 bg-gray-50/50 p-3 rounded-lg border border-gray-100">
              <div>
                <label className="text-xs text-gray-600 block mb-1 font-medium">{t.basicbutton?.fields.text}</label>
                <Input 
                  value={value.text} 
                  onChange={(e) => onChange({ ...value, text: e.target.value })} 
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 block mb-1 font-medium">{t.basicbutton?.fields.href}</label>
                <Input 
                  value={value.href} 
                  onChange={(e) => onChange({ ...value, href: e.target.value })} 
                  dir="ltr"
                  placeholder="https://"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-gray-500 block mb-1">{t.basicbutton?.fields.target}</label>
                  <Select size="small" className="w-full" value={value.target} onChange={(v) => onChange({ ...value, target: v })}
                    options={[
                      { label: t.basicbutton?.options.self, value: "_self" },
                      { label: t.basicbutton?.options.blank, value: "_blank" }
                    ]}
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 block mb-1">{t.basicbutton?.fields.size}</label>
                  <Select size="small" className="w-full" value={value.size} onChange={(v) => onChange({ ...value, size: v })}
                    options={[
                      { label: t.basicbutton?.options.sm, value: "sm" },
                      { label: t.basicbutton?.options.md, value: "md" },
                      { label: t.basicbutton?.options.lg, value: "lg" }
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 block mb-1">{t.basicbutton?.fields.variant}</label>
                <Radio.Group size="small" optionType="button" className="w-full flex" value={value.variant} onChange={(e) => onChange({ ...value, variant: e.target.value })}
                  options={[
                    { label: t.basicbutton?.options.solid, value: "solid" },
                    { label: t.basicbutton?.options.outline, value: "outline" },
                    { label: t.basicbutton?.options.ghost, value: "ghost" }
                  ]}
                />
              </div>
            </div>
          }
          style={
            <StyleTab 
              t={t} 
              value={value.styles} 
              onChange={(v) => onChange({ ...value, styles: v })} 
            />
          }
          advanced={
            <AdvancedTab 
              t={t} 
              value={value.advanced} 
              onChange={(v) => onChange({ ...value, advanced: v })} 
            />
          }
        />
      ),
    },
  },

  // ۳. رندر در DOM
  render: ({ id, settings }) => {
    // ترجمه استایل‌ها و تنظیمات پیشرفته
    const { style, className: styleClasses } = parseStyles(settings.styles);
    const { advancedClasses, CustomStyleTag, htmlId } = parseAdvanced(settings.advanced, id);

    // ساخت کلاس‌های پایه دکمه بر اساس سایز و ظاهر
    const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
    
    const sizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base font-semibold",
    };

    const variantClasses = {
      solid: "text-white hover:brightness-110",
      outline: "bg-transparent border-2 hover:bg-black/5 text-current",
      ghost: "bg-transparent hover:bg-black/5 text-current",
      link: "bg-transparent text-blue-600 hover:underline p-0",
    };

    return (
      <>
        {CustomStyleTag}
        <a
          id={htmlId}
          href={settings.href}
          target={settings.target}
          rel={settings.target === "_blank" ? "noopener noreferrer" : undefined}
          className={cn(
            baseClasses,
            sizeClasses[settings.size],
            variantClasses[settings.variant],
            styleClasses,
            advancedClasses
          )}
          style={style}
        >
          {settings.text}
        </a>
      </>
    );
  },
});