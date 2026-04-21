import { BlockProps } from "@/types/base";

export type SectionSettings = {
    flexDirection: "flex-row" | "flex-col";
    justifyContent: "justify-start" | "justify-center" | "justify-end" | "justify-between";
    alignItems: "items-start" | "items-center" | "items-stretch";
    gap: "gap-0" | "gap-4" | "gap-8" | "gap-12";
};

export type SectionProps = BlockProps<SectionSettings>;