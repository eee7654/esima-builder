

export type AdvancedConfig = {
  htmlId: string;
  customClasses: string;
  zIndex: string;
  customCss: string;
  visibleOn: string[];
};

export const defaultAdvancedConfig: AdvancedConfig = {
  htmlId: "",
  customClasses: "",
  zIndex: "auto",
  customCss: "",
  visibleOn: ["desktop", "laptop", "tablet", "mobile"],
};