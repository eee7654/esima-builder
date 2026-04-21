import { AdvancedConfig, defaultAdvancedConfig } from "./advanced";
import { StyleConfig, defaultStyleConfig } from "./style";

export type BaseSettings = {
  styles: StyleConfig;
  advanced: AdvancedConfig;
};

export type BlockProps<T = {}> = {
  settings: T & BaseSettings;
};

export const defaultBaseSettings: BaseSettings = {
  styles: defaultStyleConfig,
  advanced: defaultAdvancedConfig,
};