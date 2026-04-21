// فایل: packages/builder/src/components/ui/AdvancedTab.tsx

import React from 'react';
import { Input, Select, Collapse, Divider } from "antd";
import { FieldVisibility } from "./SharedFields";
import { AdvancedConfig } from '@/types/advanced';

export const AdvancedTab = ({ t, value, onChange }: { t: any; value: AdvancedConfig; onChange: (val: AdvancedConfig) => void; }) => {
  return (
    <Collapse size="small" ghost defaultActiveKey={['visibility', 'id_classes']}>
      
      {/* 1. شناسه‌ها و کلاس‌ها */}
      <Collapse.Panel header={<span className="text-sm font-semibold">{t.advancedTab.idAndClasses}</span>} key="id_classes" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-[10px] text-gray-500 block mb-1">{t.advancedTab.customId}</label>
            <Input size="small" placeholder="my-custom-section" dir="ltr" value={value.htmlId} onChange={(e) => onChange({ ...value, htmlId: e.target.value })} />
          </div>
          <div>
            <label className="text-[10px] text-gray-500 block mb-1">{t.advancedTab.customClasses}</label>
            <Input size="small" placeholder="class-1 class-2" dir="ltr" value={value.customClasses} onChange={(e) => onChange({ ...value, customClasses: e.target.value })} />
          </div>
          <div>
            <label className="text-[10px] text-gray-500 block mb-1">{t.advancedTab.zIndex}</label>
            <Select size="small" className="w-full" value={value.zIndex} onChange={(v) => onChange({ ...value, zIndex: v })}
              options={[
                { label: t.options.auto, value: "auto" },
                { label: "0", value: "z-0" },
                { label: "10", value: "z-10" },
                { label: "20", value: "z-20" },
                { label: "30", value: "z-30" },
                { label: "40", value: "z-40" },
                { label: "50", value: "z-50" }
              ]}
            />
          </div>
        </div>
      </Collapse.Panel>

      {/* 2. ریسپانسیو (Visibility) */}
      <Collapse.Panel header={<span className="text-sm font-semibold">{t.fields.visibility}</span>} key="visibility" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
        <FieldVisibility 
          t={t}
          value={value.visibleOn} 
          onChange={(v) => onChange({ ...value, visibleOn: v })}
        />
      </Collapse.Panel>
      <Collapse.Panel header={<span className="text-sm font-semibold">{t.advancedTab.customCss}</span>} key="custom_css" className="bg-gray-50/50 border border-gray-100 rounded-lg">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] text-blue-600 bg-blue-50 px-2 py-1.5 rounded leading-relaxed border border-blue-100">
            💡 {t.advancedTab.customCssHelp}
          </label>

          {/* 🔥 ساختار Fake Code Editor */}
          <div className="rounded-md overflow-hidden border border-gray-700 bg-[#1e1e1e] shadow-lg mt-1">
            {/* هدر ادیتور (شبیه پنجره Mac) */}
            <div className="flex items-center px-3 py-1.5 bg-[#2d2d2d] border-b border-gray-700">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
              </div>
              <span className="ml-auto text-[9px] text-gray-400 font-mono tracking-wider">custom-style.css</span>
            </div>
            
            {/* بدنه ادیتور */}
            <Input.TextArea 
              rows={8}
              dir="ltr"
              // خنثی کردن استایل‌های پیش‌فرض AntD تا شبیه ادیتور واقعی شود
              className="!font-mono !text-[12px] !bg-[#1e1e1e] !text-[#4ade80] !border-none !shadow-none focus:!ring-0 !rounded-none !p-3 selection:!bg-blue-500/30 custom-scrollbar"
              placeholder={t.advancedTab.customCssPlaceholder}
              value={value.customCss} 
              onChange={(e) => onChange({ ...value, customCss: e.target.value })} 
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>
      </Collapse.Panel>
      

    </Collapse>
  );
};