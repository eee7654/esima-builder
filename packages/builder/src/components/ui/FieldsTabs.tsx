import React from "react";
import { Tabs } from "antd";
import { LayoutTemplate, Palette, Settings2 } from "lucide-react";

interface BuilderTabsProps {
  t: any;
  structure?: React.ReactNode;
  style?: React.ReactNode;
  advanced?: React.ReactNode;
}

export const FieldsTab: React.FC<BuilderTabsProps> = ({ t, structure, style, advanced }) => {
  const items = [];
  if (structure) {
    items.push({
      key: "structure",
      label: (
        <span className="flex items-center gap-1 !text-sm">
          <LayoutTemplate size={14} /> {t.tabs.structure}
        </span>
      ),
      children: <div className="flex flex-col gap-4">{structure}</div>,
    });
  }
  if (style) {
    items.push({
      key: "style",
      label: (
        <span className="flex items-center gap-1 !text-sm">
          <Palette size={14} /> {t.tabs.style}
        </span>
      ),
      children: <div className="flex flex-col gap-4">{style}</div>,
    });
  }
  if (advanced) {
    items.push({
      key: "advanced",
      label: (
        <span className="flex items-center gap-1 !text-sm">
          <Settings2 size={14} /> {t.tabs.advanced}
        </span>
      ),
      children: <div className="flex flex-col gap-4">{advanced}</div>,
    });
  }

  return (
    <Tabs
        tabBarStyle={{width:'100%'}}
        defaultActiveKey={items[0]?.key}
        centered 
        items={items} 
        className="builder-global-tabs"
    />
  );
};