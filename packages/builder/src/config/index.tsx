import type { Config } from "@measured/puck";
import { createSectionBlock } from "../blocks/layout/Section";
import { i18n } from "@/constants/i18n";
import { generateBlocks } from "@/utils/createBlock";
import { createHeadingBlock } from "@/blocks/typography/Heading";
import { createGridBlock } from "@/blocks/layout/Grid";
import { SectionProps } from "@/types/blocks/layout/section";
import { GridProps } from "@/types/blocks/layout/grid";
import { HeadingProps } from "@/types/blocks/typography/heading";
import { BasicButtonProps } from "@/types/blocks/basic/button";
import { createBasicButtonBlock } from "@/blocks/basic/Button";

type Props = {
  Section: SectionProps;
  Grid: GridProps;
  Heading: HeadingProps;
  BasicButton: BasicButtonProps
};

// دریافت lang برای تشخیص دیکشنری پایه و userDict برای سفارشی‌سازی کاربر
export const createBuilderConfig = (lang: string = 'fa', userDict?: any): Config<Props> => {
  const internalLocale = i18n.locales[lang] ?? i18n.defaultLocale
  const t = {
    shared: {
      ...internalLocale.builder.shared,
      ...(userDict?.builder?.shared || {})
    },
    categories: {
      ...internalLocale.builder.categories,
      ...(userDict?.builder?.categories || {})
    },
    section: {
      ...internalLocale.builder.section,
      ...(userDict?.builder?.section || {})
    },
    grid: {
      ...internalLocale.builder.grid,
      ...(userDict?.builder?.grid || {})
    },
    heading: {
      ...internalLocale.builder.heading,
      ...(userDict?.builder?.heading || {})
    },
    basicbutton: {
      ...internalLocale.builder.basicbutton,
      ...(userDict?.builder?.basicbutton || {})
    },
  };
  const components = generateBlocks(t, {
    Section: createSectionBlock,
    Grid: createGridBlock,
    Heading: createHeadingBlock,
    BasicButton: createBasicButtonBlock
  });
  return {
    categories: {
      layout: { title: t.categories.layout, components: ["Section", "Grid"] },
      typography: { title: t.categories.typography, components: ["Heading"] },
      basic: { title: t.categories.basic, components: ["BasicButton"] },
      interactive: { title: t.categories.interactive, components: [] },
    },
    components
  };
};