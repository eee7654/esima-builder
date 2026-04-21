// فایل: packages/builder/src/utils/createBlock.tsx

export function generateBlocks<T extends Record<string, (t: any) => any>>(
  t: Record<string, any>, 
  blocks: T
): { [K in keyof T]: ReturnType<T[K]> } { 
  const generatedComponents: any = {};
  const sharedTranslations = t.shared || {};
  for (const [key, factoryFn] of Object.entries(blocks)) {
    const translationKey = key.toLowerCase();
    const localTranslations = t[translationKey] || {};
    const mergedT = { 
      ...sharedTranslations, 
      ...localTranslations,
      options: { ...(sharedTranslations.options || {}), ...(localTranslations.options || {}) },
      fields: { ...(sharedTranslations.fields || {}), ...(localTranslations.fields || {}) }
    };
    generatedComponents[key] = factoryFn(mergedT);
  }
  return generatedComponents;
}