import localFont from "next/font/local";

export const headingFont = localFont({
  src: "./fonts/manrope/Manrope-variable.ttf",
  weight: "200 800",
  style: "normal",
  variable: "--font-heading",
  display: "swap",
});

export const bodyFont = localFont({
  src: "./fonts/inter/Inter-variable.ttf",
  weight: "100 900",
  style: "normal",
  variable: "--font-body",
  display: "swap",
});

export const decorativeFont = localFont({
  src: "./fonts/pacifico/Pacifico-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-decorative",
  display: "swap",
});
