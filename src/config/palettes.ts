import type { TranslationKey } from "../i18n/translations";

export const SUPPORTED_PALETTES = [
  "classic",
  "clay",
  "sage",
  "slate",
  "ink",
] as const;

export type PaletteId = (typeof SUPPORTED_PALETTES)[number];

export interface PaletteOption {
  id: PaletteId;
  i18nKey: TranslationKey;
  label: string;
  light: string;
  dark: string;
  accent: string;
}

export const PALETTE_OPTIONS: readonly PaletteOption[] = [
  {
    id: "classic",
    i18nKey: "palette.classic",
    label: "Classic Sand",
    light: "#F3E8DB",
    dark: "#221D19",
    accent: "#C15C42",
  },
  {
    id: "clay",
    i18nKey: "palette.clay",
    label: "Soft Clay",
    light: "#F3EFEA",
    dark: "#1E1C1A",
    accent: "#B5654D",
  },
  {
    id: "sage",
    i18nKey: "palette.sage",
    label: "Soft Sage",
    light: "#EEF2EE",
    dark: "#191E1B",
    accent: "#517D63",
  },
  {
    id: "slate",
    i18nKey: "palette.slate",
    label: "Mist Slate",
    light: "#EEF1F5",
    dark: "#191D23",
    accent: "#517496",
  },
  {
    id: "ink",
    i18nKey: "palette.ink",
    label: "Warm Ink",
    light: "#F1F0ED",
    dark: "#1B1B1A",
    accent: "#6E685F",
  },
];
