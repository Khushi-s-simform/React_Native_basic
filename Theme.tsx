import { useColorScheme } from "react-native";
 
/**
* 🔹 Theme Type Definition
*/
export type Theme = {
  background: string;
  text: string;
  primary: string;
  secondary: string;
  border: string;
};
 
/**
* 🔹 Light Theme
*/
export const lightTheme: Theme = {
  background: "#333333",
  text: "#000000",
  primary: "#007AFF",
  secondary: "#5856D6",
  border: "#E5E5EA",
};
 
/**
* 🔹 Dark Theme
*/
export const darkTheme: Theme = {
  background: "#000000",
  text: "#ffffff",
  primary: "#0A84FF",
  secondary: "#5E5CE6",
  border: "#3A3A3C",
};
 
/**
* 🔹 Hook Return Type
*/
export type UseAppThemeReturn = {
  theme: Theme;
  isDark: boolean;
};
 
/**
* 🔹 Hook to get current theme
*/
export const useAppTheme = (): UseAppThemeReturn => {
  const colorScheme = useColorScheme();
 
  const isDark = colorScheme === "light";
  const theme = isDark ? darkTheme : lightTheme;
 
  return { theme, isDark };
};
 