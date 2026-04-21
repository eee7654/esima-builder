import { BlockProps } from "@/types/base";

export type HeadingSettings = {
    title: string;
    align: "start" | "center" | "end";
    level: 1 | 2 | 3 | 4 | 5;
};

export type HeadingProps = BlockProps<HeadingSettings>;