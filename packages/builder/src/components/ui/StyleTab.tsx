// فایل: packages/builder/src/components/ui/StyleTab.tsx

import { Input, Select, Divider, Collapse, Slider } from "antd";
import { Link, Link2Off } from "lucide-react";
import { FieldColorPicker, FieldHeight, FieldWidth } from "./SharedFields";
import { StyleConfig, BoxModel } from "@/types/style";

const FieldBoxModel = ({ 
  label, value, onChange, t 
}: { 
  label: string; value: BoxModel; onChange: (val: BoxModel) => void; t: any;
}) => {
  const handleInput = (dir: keyof Omit<BoxModel, 'isLinked'>, val: string) => {
    if (value.isLinked) {
      onChange({ top: val, right: val, bottom: val, left: val, isLinked: true });
    } else {
      onChange({ ...value, [dir]: val });
    }
  };

  return (
    <div className="mb-4 bg-white p-2 rounded border border-gray-100">
      <div className="flex justify-between items-center mb-2">
        <label className="text-[12px] text-gray-600 font-bold">{label}</label>
        <button 
          onClick={() => onChange({ ...value, isLinked: !value.isLinked })}
          className={`p-1 rounded transition-colors ${value.isLinked ? 'bg-blue-50 text-blue-500' : 'text-gray-400 hover:bg-gray-100'}`}
        >
          {value.isLinked ? <Link size={12} /> : <Link2Off size={12} />}
        </button>
      </div>
      
      <div className="flex gap-1">
        {['top', 'right', 'bottom', 'left'].map((dir) => (
          <div key={dir} className="flex flex-col items-center w-1/4">
            <Input size="small" className="text-center !text-sm" dir="ltr"
              value={value[dir as keyof Omit<BoxModel, 'isLinked'>]} 
              onChange={(e) => handleInput(dir as any, e.target.value)} 
            />
            <span className="text-[8px] text-gray-400 mt-1 uppercase">{t.options[dir]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StyleTab = ({ t, value, onChange }: { t: any; value: StyleConfig; onChange: (val: StyleConfig) => void; }) => {
  return (
    <Collapse size="small" ghost defaultActiveKey={['size', 'bg', 'spacing']}>

        <Collapse.Panel header={<span className="text-sm font-semibold">{t.styleTab.size}</span>} key="size" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
            <div className="flex flex-col gap-3">
              <FieldWidth
                  label={t.fields.width}
                  value={value.width}
                  onChange={(v) => onChange({ ...value, width: v })}
                  t={t}
              />
              <FieldHeight
                  label={t.fields.height}
                  t={t}
                  value={value.height}
                  onChange={(v) => onChange({ ...value, height: v })}
              />
            </div>
        </Collapse.Panel>

      <Collapse.Panel header={<span className="text-sm font-semibold">{t.styleTab.bg}</span>} key="bg" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
        <FieldColorPicker label={t.fields.bgColor} value={value.backgroundColor} onChange={(v) => onChange({ ...value, backgroundColor: v })} />
      </Collapse.Panel>

      <Collapse.Panel header={<span className="text-sm font-semibold">{t.styleTab.spacing}</span>} key="spacing" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
        <FieldBoxModel label={t.fields.padding} value={value.padding} onChange={(v) => onChange({ ...value, padding: v })} t={t} />
        <FieldBoxModel label={t.fields.margin} value={value.margin} onChange={(v) => onChange({ ...value, margin: v })} t={t} />
      </Collapse.Panel>

      <Collapse.Panel header={<span className="text-sm font-semibold">{t.styleTab.border}</span>} key="border" className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg">
        <FieldBoxModel label={t.fields.borderRadius} value={value.borderRadius} onChange={(v) => onChange({ ...value, borderRadius: v })} t={t} />
        <Divider style={{ margin: "12px 0" }} dashed />
        <div className="grid grid-cols-2 gap-2 mb-3">
           <FieldColorPicker label={t.fields.borderColor} value={value.borderColor} onChange={(v) => onChange({ ...value, borderColor: v })} />
           <div className="ms-2">
             <label className="text-[12px] text-gray-500 block mb-1">{t.fields.borderStyle}</label>
             <Select size={'middle'} className="w-full" value={value.borderStyle} onChange={(v) => onChange({ ...value, borderStyle: v })}
               options={[{ label: t.options.none, value: "none" }, { label: t.options.solid, value: "solid" }, { label: t.options.dotted, value: "dotted" }, { label: t.options.dashed, value: "dashed" }]}
             />
           </div>
        </div>
        {value.borderStyle !== "none" && (
          <FieldBoxModel label={t.fields.borderWidth} value={value.borderWidth} onChange={(v) => onChange({ ...value, borderWidth: v })} t={t} />
        )}
      </Collapse.Panel>

      <Collapse.Panel header={<span className="text-sm font-semibold">{t.styleTab.effects}</span>} key="effects" className="bg-gray-50/50 border border-gray-100 rounded-lg">
         <div className="mb-4">
           <label className="text-[12px] text-gray-500 block mb-1">{t.fields.boxShadow}</label>
           <Select size={'middle'} className="w-full" value={value.boxShadow} onChange={(v) => onChange({ ...value, boxShadow: v })}
              options={[
                { label: t.options.shadowNone, value: "shadow-none" },
                { label: t.options.shadowSm, value: "shadow-sm" },
                { label: t.options.shadowMd, value: "shadow-md" },
                { label: t.options.shadowLg, value: "shadow-lg" }
              ]}
           />
         </div>
         <div>
           <label className="text-[12px] text-gray-500 block mb-1">{t.fields.opacity}: {value.opacity}%</label>
           <Slider min={0} max={100} value={value.opacity} onChange={(v) => onChange({ ...value, opacity: v })} />
         </div>
      </Collapse.Panel>
    </Collapse>
  );
};