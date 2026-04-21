// فایل: packages/builder/src/types/style.ts

export type HeightSettings = {
  type: "auto" | "screen" | "custom";
  customValue: string;
};

export type WidthSettings = { 
  type: "auto" | "full" | "custom"; 
  customValue: string; 
};

export type BoxModel = {
  top: string; 
  right: string; 
  bottom: string; 
  left: string;
  isLinked: boolean;
};


export type StyleConfig = {
  width?: WidthSettings; 
  height?: HeightSettings;
  padding: BoxModel;
  margin: BoxModel;
  backgroundColor: string; 
  borderWidth: BoxModel;
  borderColor: string;
  borderStyle: "solid" | "dashed" | "dotted" | "none";
  borderRadius: BoxModel;
  boxShadow: string; 
  opacity: number; 
};


export const defaultStyleConfig: StyleConfig = {
  width: { type: "auto", customValue: "" },
  height: { type: "auto", customValue: "" },
  padding: { top: "0px", right: "0px", bottom: "0px", left: "0px", isLinked: true },
  margin: { top: "0px", right: "0px", bottom: "0px", left: "0px", isLinked: true },
  backgroundColor: "transparent",
  borderWidth: { top: "0px", right: "0px", bottom: "0px", left: "0px", isLinked: true },
  borderColor: "transparent",
  borderStyle: "none",
  borderRadius: { top: "0px", right: "0px", bottom: "0px", left: "0px", isLinked: true },
  boxShadow: "shadow-none",
  opacity: 100
};