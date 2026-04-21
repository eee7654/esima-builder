// فایل: packages/builder/src/blocks/Section/index.tsx
import React from "react";
import { DropZone, type ComponentConfig } from "@measured/puck";
import { Tabs, Select, Input, Checkbox } from "antd";
import { FieldsTab } from "@/components/ui/FieldsTabs";
import { FieldColorPicker, FieldCssId, FieldHeight, FieldVisibility } from "@/components/ui/SharedFields";
import { cn } from "@/utils/cn";
import { SectionProps } from "@/types/blocks/layout/section";
import { defaultBaseSettings } from "@/types/base";
import { StyleTab } from "@/components/ui/StyleTab";
import { parseStyles } from "@/utils/styleParser";
import { AdvancedTab } from "@/components/ui/AdvancedTab";
import { parseAdvanced } from "@/utils/advancedParser";

export const createSectionBlock = (t: any): ComponentConfig<SectionProps> => ({
  defaultProps: {
    settings: {
      ...defaultBaseSettings,
      flexDirection: "flex-col",
      justifyContent: "justify-start",
      alignItems: "items-stretch",
      gap: "gap-4",
    },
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
                <label className="text-xs text-gray-500 block mb-1">{t.fields.direction}</label>
                <Select
                  className="w-full"
                  value={value.flexDirection}
                  onChange={(v) => onChange({ ...value, flexDirection: v })}
                  options={[
                    { label: t.options.row, value: "flex-row" },
                    { label: t.options.col, value: "flex-col" },
                  ]}
                />
              </div>
              {/* Selectهای دیگه (Justify و Padding) هم اینجا میان... */}
            </>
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

  render: ({ id, settings }) => {
    const { style, className: styleClasses } = parseStyles(settings.styles);
    const { advancedClasses, CustomStyleTag, htmlId } = parseAdvanced(settings.advanced, id);
    return (
      <>
        {CustomStyleTag}
        <section
          id={htmlId}
          className={cn(
            "transition-all duration-300 relative",
            styleClasses,
            advancedClasses
          )}
          style={style}
        >
          <div
            className={cn(
              "w-full max-w-7xl mx-auto flex",
              settings.flexDirection,
              settings.justifyContent,
              settings.alignItems,
              settings.gap
            )}
          >
            <DropZone zone="section-content" />
          </div>
        </section>
      </>
    );
  },
});