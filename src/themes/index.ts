import FwewTheme from "@/themes/fwew";
import { type Dialect } from "@/types/common";
import { type Theme } from "expo-router/react-navigation";
import type { JSX } from "react";
import type { ColorSchemeName, TextInputProps, TextProps, ViewProps } from "react-native";

export type ColorExtension = Record<
  "light" | "dark",
  {
    text: string;
    background: string;
    tint: string;
    placeholder: string;
    tabIconDefault: string;
    tabIconSelected: string;
    link: string;
    innerCard: string;
  }
>;

export type ThemeType = {
  light: Record<Dialect, Theme>;
  dark: Record<Dialect, Theme>;
  ext: ColorExtension;
  components: {
    Text: (props: TextProps) => JSX.Element;
    MonoText: (props: TextProps) => JSX.Element;
    BoldText: (props: TextProps) => JSX.Element;
    ItalicText: (props: TextProps) => JSX.Element;
    UnderlinedText: (props: TextProps) => JSX.Element;
    CardView: (props: ViewProps) => JSX.Element;
    TextInput: (props: TextInputProps) => JSX.Element;
  };
  updatePWATheme: (dialect: Dialect) => void;
};

const ThemeMap = {
  fwew: FwewTheme,
};

export type ThemeName = keyof typeof ThemeMap;

export const ThemeNames = Object.keys(ThemeMap) as ThemeName[];

export function getTheme(themeName: ThemeName, colorScheme: ColorSchemeName, dialect: Dialect): Theme {
  if (!colorScheme) {
    colorScheme = "light";
  }
  return ThemeMap[themeName][colorScheme][dialect];
}

export function getColorExtension(themeName: ThemeName): ColorExtension {
  return ThemeMap[themeName].ext;
}

export function getThemedComponents(themeName: ThemeName) {
  return ThemeMap[themeName].components;
}

export function getPWAThemeUpdater(themeName: ThemeName) {
  return ThemeMap[themeName].updatePWATheme;
}
