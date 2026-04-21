import { ComponentConfig } from "@measured/puck";
import { Typography, Input, Select, Radio } from "antd";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { FieldsTab } from "@/components/ui/FieldsTabs";
import { FieldHeight } from "@/components/ui/SharedFields";
import { HeadingProps } from "@/types/blocks/typography/heading";
import { defaultBaseSettings } from "@/types/base";
import { StyleTab } from "@/components/ui/StyleTab";
import { parseStyles } from "@/utils/styleParser";

const { Title } = Typography;

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export const createHeadingBlock = (t: any): ComponentConfig<HeadingProps> => ({
  defaultProps: {
    settings: {
      ...defaultBaseSettings,
      title: t.defaultText, 
      align: "start", 
      level: 2,
    }
  },
  fields: {
    settings: {
      type: "custom",
      render: ({ value, onChange }) => (
        <FieldsTab
          t={t}
          structure={
            <>
              <div>
                <label className="text-xs text-gray-500 block mb-1">{t.titleLabel}</label>
                <Input.TextArea
                  rows={2}
                  value={value.title}
                  onChange={(e) => onChange({ ...value, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">{t.levelLabel}</label>
                <Select
                  className="w-full"
                  value={value.level}
                  onChange={(v) => onChange({ ...value, level: v })}
                  options={[
                    { label: t.options.level.xl, value: 1 },
                    { label: t.options.level.lg, value: 2 },
                    { label: t.options.level.md, value: 3 },
                    { label: t.options.level.sm, value: 4 },
                    { label: t.options.level.xs, value: 5 },
                  ]}
                />
              </div>
            </>
          }
          style={
            <StyleTab
              t={t} 
              value={value.styles} 
              onChange={(v) => onChange({ ...value, styles: v })} 
            />
          }
        />
      )
    }
  },
  
  render: ({ settings }) => {
    const getVisibilityClasses = (visibleOn: string[] = []) => {
      if (visibleOn.length === 0) return "hidden";
      return [
        visibleOn.includes("mobile") ? "flex" : "hidden",
        visibleOn.includes("tablet") ? "md:flex" : "md:hidden",
        visibleOn.includes("laptop") ? "lg:flex" : "lg:hidden",
        visibleOn.includes("desktop") ? "xl:flex" : "xl:hidden",
      ].join(" ");
    };
    const { style: parsedStyle, className: parsedClassName } = parseStyles(settings.styles);
    return (
      <Title
        level={settings.level} 
        className={cn(
          getVisibilityClasses(settings.advanced.visibleOn),
          parsedClassName
        )}
        style={{...parsedStyle,textAlign: settings.align}}
        >
        {settings.title}
      </Title>
    )
  },
});