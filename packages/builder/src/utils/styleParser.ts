// فایل: packages/builder/src/utils/styleParser.ts

import React from "react";
import { StyleConfig } from "@/types/style";
import { cn } from "./cn";

const resolveWidth = (w?: StyleConfig['width']) => {
  if (!w || w.type === 'auto') return undefined;
  if (w.type === "full") return '100%';
  return w.customValue;
};
const resolveHeight = (h?: StyleConfig['height']) => {
  if (!h || h.type === 'auto') return undefined;
  if (h.type === 'screen') return '100vh';
  return h.customValue;
};

export const parseStyles = (config: StyleConfig) => {
  const inlineStyles: React.CSSProperties = {
    width: resolveWidth(config.width),
    height: resolveHeight(config.height),
    
    backgroundColor: config.backgroundColor !== 'transparent' ? config.backgroundColor : undefined,
    
    // Padding
    paddingTop: config.padding.top || undefined,
    paddingRight: config.padding.right || undefined,
    paddingBottom: config.padding.bottom || undefined,
    paddingLeft: config.padding.left || undefined,
    
    // Margin
    marginTop: config.margin.top || undefined,
    marginRight: config.margin.right || undefined,
    marginBottom: config.margin.bottom || undefined,
    marginLeft: config.margin.left || undefined,
    
    // Border
    borderTopWidth: config.borderWidth.top || undefined,
    borderRightWidth: config.borderWidth.right || undefined,
    borderBottomWidth: config.borderWidth.bottom || undefined,
    borderLeftWidth: config.borderWidth.left || undefined,
    borderColor: config.borderColor !== 'transparent' ? config.borderColor : undefined,
    borderStyle: config.borderStyle !== 'none' ? config.borderStyle : undefined,
    
    // Border Radius
    borderTopLeftRadius: config.borderRadius.top || undefined,
    borderTopRightRadius: config.borderRadius.right || undefined,
    borderBottomRightRadius: config.borderRadius.bottom || undefined,
    borderBottomLeftRadius: config.borderRadius.left || undefined,
    
    // Opacity
    opacity: config.opacity !== 100 ? config.opacity / 100 : undefined,
  };


  const classes = cn(
    config.boxShadow !== "shadow-none" && config.boxShadow
  );

  return {
    style: inlineStyles,
    className: classes
  };
};