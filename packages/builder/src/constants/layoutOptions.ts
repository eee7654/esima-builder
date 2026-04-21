// فایل: packages/builder/src/constants/layoutOptions.ts

export const getWidthOptions = (vp: string) => {
  const WIDTH_MAP: Record<string, any[]> = {
    desktop: [{ label: "100%", value: "xl:w-full" }, { label: "50%", value: "xl:w-1/2" }, { label: "33%", value: "xl:w-1/3" }, { label: "25%", value: "xl:w-1/4" }],
    laptop:  [{ label: "100%", value: "lg:w-full" }, { label: "50%", value: "lg:w-1/2" }, { label: "33%", value: "lg:w-1/3" }, { label: "25%", value: "lg:w-1/4" }],
    tablet:  [{ label: "100%", value: "md:w-full" }, { label: "50%", value: "md:w-1/2" }, { label: "33%", value: "md:w-1/3" }, { label: "25%", value: "md:w-1/4" }],
    mobile:  [{ label: "100%", value: "w-full" },    { label: "50%", value: "w-1/2" },    { label: "33%", value: "w-1/3" },    { label: "25%", value: "w-1/4" }],
  };
  return WIDTH_MAP[vp] || WIDTH_MAP.mobile;
};

export const getOrderOptions = (vp: string, t: any) => {
  const l_normal = t?.options?.orderNormal;
  const l_first = t?.options?.orderFirst;
  const l_last = t?.options?.orderLast;
  const ORDER_MAP: Record<string, any[]> = {
    desktop: [{ label: l_normal, value: "xl:order-none" }, { label: l_first, value: "xl:order-first" }, { label: l_last, value: "xl:order-last" }],
    laptop:  [{ label: l_normal, value: "lg:order-none" }, { label: l_first, value: "lg:order-first" }, { label: l_last, value: "lg:order-last" }],
    tablet:  [{ label: l_normal, value: "md:order-none" }, { label: l_first, value: "md:order-first" }, { label: l_last, value: "md:order-last" }],
    mobile:  [{ label: l_normal, value: "order-none" },    { label: l_first, value: "order-first" },    { label: l_last, value: "order-last" }],
  };
  return ORDER_MAP[vp] || ORDER_MAP.mobile;
};

export const getWrapOptions = (vp: string, t: any) => {
  const l_auto = t?.options?.wrapAuto;
  const l_none = t?.options?.wrapNone;
  const WRAP_MAP: Record<string, any[]> = {
    desktop: [{ label: l_auto, value: "xl:flex-wrap" }, { label: l_none, value: "xl:flex-nowrap" }],
    laptop:  [{ label: l_auto, value: "lg:flex-wrap" }, { label: l_none, value: "lg:flex-nowrap" }],
    tablet:  [{ label: l_auto, value: "md:flex-wrap" }, { label: l_none, value: "md:flex-nowrap" }],
    mobile:  [{ label: l_auto, value: "flex-wrap" },    { label: l_none, value: "flex-nowrap" }],
  };
  return WRAP_MAP[vp] || WRAP_MAP.mobile;
};