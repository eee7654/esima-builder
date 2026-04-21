import { HeightSettings, StyleConfig, WidthSettings } from "@/types/style";
import { Input, Checkbox, ColorPicker, Select } from "antd";
import { Monitor, LaptopMinimal, Tablet, Smartphone, Eye, EyeOff } from "lucide-react";


export const FieldColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
  <div>
    <label className="text-[12px] text-gray-500 block mb-1">{label}</label>
    <ColorPicker
      className="!min-w-[106px]"
      showText 
      value={value === "transparent" ? null : value}
      onChange={(color) => onChange(color ? color.toHexString() : "transparent")}
    />
  </div>
);


export const FieldCssId = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
  <div>
    <label className="text-xs text-gray-500 block mb-1">{label}</label>
    <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="ex: my-element" />
  </div>
);




// ... بقیه کدهای فایل

export const FieldVisibility = ({ 
  label, value, onChange, t 
}: { 
  label?: string, value: string[], onChange: (val: string[]) => void, t: any 
}) => {
  const devices = [
    { id: 'desktop', icon: <Monitor size={18} strokeWidth={1.5} />, label: t?.options.desktop },
    { id: 'laptop', icon: <LaptopMinimal size={18} strokeWidth={1.5} />, label: t?.options.laptop },
    { id: 'tablet', icon: <Tablet size={18} strokeWidth={1.5} />, label: t?.options.tablet },
    { id: 'mobile', icon: <Smartphone size={18} strokeWidth={1.5} />, label: t?.options.mobile },
  ];

  const toggleVisibility = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter(v => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <div className="w-full">
      {label && <label className="text-xs text-gray-700 font-bold block mb-3">{label}</label>}
      <div className="flex justify-between items-center gap-2">
        {devices.map(dev => {
          const isVisible = value.includes(dev.id); 
          return (
            <div
              key={dev.id}
              onClick={() => toggleVisibility(dev.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer transition-all duration-200 border w-1/4 select-none
                ${isVisible 
                  ? 'bg-white border-blue-200 text-blue-600 shadow-sm hover:border-blue-300' 
                  : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100 opacity-70'
                }`}
            >
              {dev.icon}
              <span className="text-[9px] mt-1.5 font-medium">{dev.label}</span>
              {isVisible ? (
                <Eye size={12} className="mt-1.5 text-blue-400" />
              ) : (
                <EyeOff size={12} className="mt-1.5 text-red-400 opacity-60" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FieldWidth = ({ label, value, onChange, t }: { label: string; value: WidthSettings; onChange: (val: WidthSettings) => void; t: any; }) => (
  <div>
    <label className="text-xs text-gray-500 block mb-1">{label}</label>
    <div className="flex gap-2">
      <Select
        className={value.type === "custom" ? "w-2/3" : "w-full"}
        value={value.type}
        onChange={(v) => onChange({ ...value, type: v })}
        options={[
          { label: t?.options?.auto, value: "auto" },
          { label: t?.options?.full, value: "full" },
          { label: t?.options?.custom, value: "custom" },
        ]}
      />
      {value.type === "custom" && (
        <Input
          className="w-1/3"
          placeholder="مثلاً 100px یا 50vw"
          value={value.customValue}
          onChange={(e) => onChange({ ...value, customValue: e.target.value })}
          dir="ltr"
        />
      )}
    </div>
  </div>
);

export const FieldHeight = ({ label, value, onChange, t }: { label: string; value: HeightSettings; onChange: (val: HeightSettings) => void; t: any; }) => (
  <div>
    <label className="text-xs text-gray-500 block mb-1">{label}</label>
    <div className="flex gap-2">
      <Select
        className={value.type === "custom" ? "w-2/3" : "w-full"}
        value={value.type}
        onChange={(v) => onChange({ ...value, type: v })} 
        options={[
          { label: t?.options?.auto, value: "auto" },
          { label: t?.options?.screen, value: "screen" },
          { label: t?.options?.custom, value: "custom" },
        ]}
      />
      {value.type === "custom" && (
        <Input
          className="w-1/3"
          placeholder="مثلاً: 500px یا 50vh"
          value={value.customValue}
          onChange={(e) => onChange({ ...value, customValue: e.target.value })}
          dir="ltr"
        />
      )}
    </div>
  </div>
);
