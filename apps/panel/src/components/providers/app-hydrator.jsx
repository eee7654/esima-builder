// src/components/providers/app-hydrator.jsx
"use client";

import { useHydrateAtoms } from 'jotai/utils';
import { dictAtom, langAtom, dirAtom } from '@/store/i18nAtom';

export function AppHydrator({  dict, lang, dir, children }) {
  useHydrateAtoms([
    [dictAtom, dict || {}],
    [langAtom, lang || 'fa'],
    [dirAtom, dir || 'rtl'],
  ]);

  return <>{children}</>;
}