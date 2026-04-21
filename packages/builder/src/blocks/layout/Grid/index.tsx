import { DropZone, type ComponentConfig } from "@measured/puck";
import { Select, Divider, Button, Collapse, Radio, Tooltip } from "antd";
import { 
  Plus, Trash2, LayoutGrid, BoxSelect, ArrowRight, ArrowDown, ArrowUp, Copy
} from "lucide-react";

import { FieldsTab } from "@/components/ui/FieldsTabs";
import { FieldCssId, FieldVisibility } from "@/components/ui/SharedFields";
import { ResponsiveControl } from "@/components/ui/ResponsiveControl"; 
import { StyleTab } from "@/components/ui/StyleTab";
import { parseStyles } from "@/utils/styleParser";
import { cn } from "@/utils/cn";
import { GridColumn, GridProps } from "@/types/blocks/layout/grid";
import { defaultBaseSettings } from "@/types/base";
import { getOrderOptions, getWidthOptions, getWrapOptions } from "@/constants/layoutOptions";
import { AdvancedTab } from "@/components/ui/AdvancedTab";
import { parseAdvanced } from "@/utils/advancedParser";


export const createGridBlock = (t: any): ComponentConfig<GridProps> => ({
  defaultProps: {
    settings: {
      ...defaultBaseSettings,
      parentDirection: "flex-row",
      wrapDesktop: "xl:flex-nowrap", wrapLaptop: "lg:flex-nowrap", wrapTablet: "md:flex-nowrap", wrapMobile: "flex-wrap",
      parentJustify: "justify-start",
      parentAlign: "items-stretch",
      gap: "gap-4",
      columns: [
        { 
          id: "1", 
          widthDesktop: "xl:w-1/2", widthLaptop: "lg:w-1/2", widthTablet: "md:w-1/2", widthMobile: "w-full", 
          orderDesktop: "xl:order-none", orderLaptop: "lg:order-none", orderTablet: "md:order-none", orderMobile: "order-none",
          alignSelf: "self-auto", innerDirection: "flex-col", innerJustify: "justify-start", innerAlign: "items-stretch",innerGap: "gap-4", 
          padding: "p-4", backgroundColorClass: "transparent" 
        },
        { 
          id: "2", 
          widthDesktop: "xl:w-1/2", widthLaptop: "lg:w-1/2", widthTablet: "md:w-1/2", widthMobile: "w-full", 
          orderDesktop: "xl:order-none", orderLaptop: "lg:order-none", orderTablet: "md:order-none", orderMobile: "order-none",
          alignSelf: "self-auto", innerDirection: "flex-col", innerJustify: "justify-start", innerAlign: "items-stretch", innerGap: "gap-4",
          padding: "p-4", backgroundColorClass: "transparent" 
        },
      ],
    },
  },

  fields: {
    settings: {
      type: "custom",
      render: ({ value, onChange }) => {
        const updateCol = (index: number, field: keyof GridColumn, val: any) => {
          const newCols = [...value.columns];
          newCols[index] = { ...newCols[index], [field]: val };
          onChange({ ...value, columns: newCols });
        };

        // 🔥 ۱. تابع جابه‌جایی ستون (بالا و پایین)
        const moveCol = (index: number, direction: 'up' | 'down') => {
          if (direction === 'up' && index === 0) return; // اگر اولی است بالاتر نرود
          if (direction === 'down' && index === value.columns.length - 1) return; // اگر آخری است پایین‌تر نرود

          const newCols = [...value.columns];
          const swapIndex = direction === 'up' ? index - 1 : index + 1;
          // جابه‌جایی دو آیتم در آرایه
          [newCols[index], newCols[swapIndex]] = [newCols[swapIndex], newCols[index]];
          onChange({ ...value, columns: newCols });
        };

        // 🔥 ۲. تابع تکثیر (Clone) ستون
        const cloneCol = (index: number) => {
          const colToClone = value.columns[index];
          // نکته حیاتی: حتماً باید ID جدید بسازیم تا DropZone ها تداخل نکنند
          const newCol = { ...colToClone, id: Math.random().toString(36).substr(2, 9) }; 
          const newCols = [...value.columns];
          // ستون جدید را دقیقاً بعد از همین ستون درج می‌کنیم (نه در انتهای لیست)
          newCols.splice(index + 1, 0, newCol); 
          onChange({ ...value, columns: newCols });
        };

        const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

        return (
          <FieldsTab
            t={t}
            structure={
              <>
                {/* ----------------- لایه ۲ و ۳: ستون‌ها ----------------- */}
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-1">
                    <BoxSelect size={14}/> {t.fields?.columns || "مدیریت ستون‌ها"}
                  </label>
                  
                  <Collapse size="small" ghost accordion className="bg-white border-gray-200">
                    {value.columns.map((col, index) => (
                      <Collapse.Panel
                        className="bg-gray-50/50 mb-2 border border-gray-100 rounded-lg"
                        header={<span className="text-sm">{t.columnSettings} {index + 1}</span>} 
                        key={col.id}
                        extra={
                    <div 
                      className="flex items-center gap-2" 
                      onClick={(e) => e.stopPropagation()} // جلوگیری از باز و بسته شدن آکاردئون هنگام کلیک روی آیکون‌ها
                    >
                      <Tooltip title="انتقال به قبل">
                        <ArrowUp 
                          size={14} 
                          className={`cursor-pointer transition-colors ${index === 0 ? 'text-gray-300' : 'text-gray-500 hover:text-blue-500'}`} 
                          onClick={() => moveCol(index, 'up')}
                        />
                      </Tooltip>
                      <Tooltip title="انتقال به بعد">
                        <ArrowDown 
                          size={14} 
                          className={`cursor-pointer transition-colors ${index === value.columns.length - 1 ? 'text-gray-300' : 'text-gray-500 hover:text-blue-500'}`} 
                          onClick={() => moveCol(index, 'down')}
                        />
                      </Tooltip>
                      <Tooltip title="تکثیر (Clone)">
                        <Copy 
                          size={13} 
                          className="cursor-pointer text-gray-500 hover:text-green-500 transition-colors ml-1" 
                          onClick={() => cloneCol(index)}
                        />
                      </Tooltip>
                      <Trash2 
                        size={14} 
                        className="cursor-pointer text-gray-500 hover:text-red-500 transition-colors" 
                        onClick={() => { onChange({ ...value, columns: value.columns.filter(c => c.id !== col.id) }); }}
                      />
                    </div>
                  }
                      >
                        <div className="flex flex-col gap-2">
                          <ResponsiveControl t={t}>
                            {(viewport) => {
                              const vpKey = capitalize(viewport);
                              const widthKey = `width${vpKey}` as keyof GridColumn;
                              const orderKey = `order${vpKey}` as keyof GridColumn;

                              return (
                                <div className="flex flex-col gap-2">
                                  <div>
                                    <label className="text-[12px] text-gray-500 mb-1 block">{t.fields.colWidth} {viewport}</label>
                                    <Radio.Group 
                                      size={'middle'} optionType="button" buttonStyle="solid" className="w-full flex gridColWidth"
                                      value={col[widthKey]} 
                                      onChange={(e) => updateCol(index, widthKey, e.target.value)}
                                      options={getWidthOptions(viewport)}
                                    />
                                  </div>
                                  
                                  <div>
                                    <label className="text-[12px] text-gray-500 mb-1 block">{t.fields.order} {viewport}</label>
                                    <Radio.Group 
                                      size={'middle'} optionType="button" className="w-full flex"
                                      value={col[orderKey]} 
                                      onChange={(e) => updateCol(index, orderKey, e.target.value)}
                                      options={getOrderOptions(viewport, t)} // 🔥 t اضافه شد
                                    />
                                  </div>
                                </div>
                              )
                            }}
                          </ResponsiveControl>

                          <div>
                            <label className="text-[12px] text-gray-500 block mb-1">{t.layer3}</label>
                            <Radio.Group
                              size={'middle'} optionType="button" className="w-full !flex gridDir mb-3" buttonStyle="solid"
                              value={col.innerDirection} onChange={(e) => updateCol(index, "innerDirection", e.target.value)}
                              options={[
                                { label: <Tooltip title={t.options.rowDir} className="w-full"><ArrowRight size={18}/></Tooltip>, value: "flex-row" },
                                { label: <Tooltip title={t.options.colDir} className="w-full"><ArrowDown size={18}/></Tooltip>, value: "flex-col" }
                              ]}
                            />

                            <div className="flex flex-col gap-2 mt-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-600">{t.fields.verticalAlign}</span>
                                <Select size={'middle'} className="w-[120px]" 
                                  value={col.innerDirection === "flex-col" ? col.innerJustify : col.innerAlign} 
                                  onChange={(v) => updateCol(index, col.innerDirection === "flex-col" ? "innerJustify" : "innerAlign", v)}
                                  options={[
                                    { label: t.options.top, value: col.innerDirection === "flex-col" ? "justify-start" : "items-start" },
                                    { label: t.options.center, value: col.innerDirection === "flex-col" ? "justify-center" : "items-center" },
                                    { label: t.options.bottom, value: col.innerDirection === "flex-col" ? "justify-end" : "items-end" },
                                    { label: t.options.stretch, value: col.innerDirection === "flex-col" ? "justify-between" : "items-stretch" }
                                  ]}
                                />
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-[12px] text-gray-600">{t.fields.horizontalAlign}</span>
                                <Select size={'middle'} className="w-[120px]" 
                                  value={col.innerDirection === "flex-col" ? col.innerAlign : col.innerJustify} 
                                  onChange={(v) => updateCol(index, col.innerDirection === "flex-col" ? "innerAlign" : "innerJustify", v)}
                                  options={[
                                    { label: t.options.start, value: col.innerDirection === "flex-col" ? "items-start" : "justify-start" },
                                    { label: t.options.center, value: col.innerDirection === "flex-col" ? "items-center" : "justify-center" },
                                    { label: t.options.end, value: col.innerDirection === "flex-col" ? "items-end" : "justify-end" },
                                    { label: t.options.stretch, value: col.innerDirection === "flex-col" ? "items-stretch" : "justify-between" }
                                  ]}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </Collapse.Panel>
                    ))}
                  </Collapse>

                  <Button type="dashed" block icon={<Plus size={14} />} 
                    onClick={() => {
                      const id = Math.random().toString(36).substr(2, 9);
                      onChange({ ...value, columns: [...value.columns, { 
                        id, widthDesktop: "xl:w-1/2", widthLaptop: "lg:w-1/2", widthTablet: "md:w-1/2", widthMobile: "w-full", 
                        orderDesktop: "xl:order-none", orderLaptop: "lg:order-none", orderTablet: "md:order-none", orderMobile: "order-none",
                        alignSelf: "self-auto", innerDirection: "flex-col", innerJustify: "justify-start", innerAlign: "items-stretch",innerGap: "gap-4", padding: "p-4", backgroundColorClass: "transparent" 
                      }]});
                    }}
                  >
                    {t.addColumn || "افزودن ستون"}
                  </Button>
                </div>

                {/* ----------------- لایه ۱: کانتینر مادر ----------------- */}
                <Divider orientation={'horizontal'} plain className="!border-gray-400">
                  <span className="text-[12px] text-gray-400 font-bold flex items-center gap-1">
                     <LayoutGrid size={12} /> {t.layer1 || "لایه ۱ (مادر)"}
                  </span>
                </Divider>

                <div className="flex flex-col gap-2">
                   <div className="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <label className="text-[12px] text-gray-500 block mb-1">{t.fields.direction}</label>
                        <Radio.Group
                          size={'medium'}
                          optionType="button"
                          className="w-full !flex gridDir"
                          
                          value={value.parentDirection}
                          onChange={(e) => onChange({ ...value, parentDirection: e.target.value })}
                          options={[
                            { label: <Tooltip title={t.options.rowDir} className="w-full"><ArrowRight size={18}/></Tooltip>, value: "flex-row" },
                            { label: <Tooltip title={t.options.colDir} className="w-full"><ArrowDown size={18}/></Tooltip>, value: "flex-col" }
                          ]}
                        />
                      </div>
                      <div className="w-full">
                        <label className="text-[12px] text-gray-500 block mb-1">{t.fields.verticalAlign}</label>
                        <Select size={'middle'} className="w-full" value={value.parentAlign} onChange={(v) => onChange({ ...value, parentAlign: v })}
                          options={[{ label: t.options.stretch, value: "items-stretch" }, { label: t.options.top, value: "items-start" }, { label: t.options.center, value: "items-center" }, { label: t.options.bottom, value: "items-end" }]}
                        />
                      </div>
                   </div>

                   <ResponsiveControl t={t}>
                    {(viewport) => {
                      const wrapKey = `wrap${capitalize(viewport)}` as keyof typeof value;
                      return (
                        <div className="w-full">
                          <label className="text-[10px] text-gray-500 block mb-1">{t.fields.wrap} {viewport}</label>
                          <Radio.Group size={'middle'} optionType="button" className="w-full flex"
                            value={value[wrapKey] as string} 
                            onChange={(e) => onChange({ ...value, [wrapKey]: e.target.value })}
                            options={getWrapOptions(viewport, t)}
                          />
                        </div>
                      )
                    }}
                  </ResponsiveControl>
                </div>
              </>
            }
            
            // 🔥 اینجاست که کل قدرت تب استایل به کامپوننت گرید متصل می‌شود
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
        );
      },
    },
  },

  // ========================================================
  // 3. رندر کردن گرید + تزریق موتور استایل
  // ========================================================
  render: ({ id, settings }) => {
    const { style, className: styleClasses } = parseStyles(settings.styles);
    const { advancedClasses, CustomStyleTag, htmlId } = parseAdvanced(settings.advanced, id);
    return (
      <>
        {CustomStyleTag}
        <div
          id={htmlId}
          className={cn(
            "transition-all duration-300 relative flex", 
            settings.parentDirection,
            settings.wrapMobile, settings.wrapTablet, settings.wrapLaptop, settings.wrapDesktop,
            settings.parentJustify, settings.parentAlign, settings.gap,
            styleClasses,
            advancedClasses
          )}
          style={style}
        >
          {settings.columns.map((col) => (
            <div 
              key={col.id} 
              className={cn(
                "relative transition-all flex flex-col",
                col.widthMobile, col.widthTablet, col.widthLaptop, col.widthDesktop,
                col.orderMobile, col.orderTablet, col.orderLaptop, col.orderDesktop,
                col.alignSelf
              )}
            >
              <div 
                className={cn(
                  "w-full h-full flex flex-col transition-colors", 
                  col.padding, // پدینگ ساده‌ی خود ستون
                  "border border-dashed border-transparent hover:border-blue-200" 
                )}
                style={{ backgroundColor: col.backgroundColorClass !== 'transparent' ? col.backgroundColorClass : undefined }}
              >
                <DropZone 
                  zone={`col-${col.id}`} 
                  className={cn(
                    "w-full flex-1 flex", 
                    col.innerDirection, 
                    col.innerJustify, 
                    col.innerAlign,
                    col.innerGap || "gap-4"
                  )}
                />
              </div>
            </div>
          ))}
        </div>
      </>
    );
  },
});