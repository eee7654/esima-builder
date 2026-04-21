import { BlockProps } from "@/types/base";

export type BasicButtonSettings = {
  text: string;
  href: string;
  target: "_self" | "_blank";
  variant: "solid" | "outline" | "ghost" | "link";
  size: "sm" | "md" | "lg";
};

export type BasicButtonProps = BlockProps<BasicButtonSettings>;