import { BlockProps } from "@/types/base";

export type GridColumn = {
  id: string;
  widthDesktop: string; widthLaptop: string; widthTablet: string; widthMobile: string;
  orderDesktop: string; orderLaptop: string; orderTablet: string; orderMobile: string;
  alignSelf: string;
  innerDirection: "flex-col" | "flex-row";
  innerJustify: string;
  innerAlign: string;
  innerGap: string;
  padding: string;
  backgroundColorClass: string;
};

export type GridSettings = {
  parentDirection: "flex-row" | "flex-col" | "flex-row-reverse";
  wrapDesktop: string; wrapLaptop: string; wrapTablet: string; wrapMobile: string;
  parentJustify: string;
  parentAlign: string;
  gap: string;
  columns: GridColumn[];
};

export type GridProps = BlockProps<GridSettings>;