export const randomHex = () =>
  "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

export const generatePalette = (count = 5) =>
  Array.from({ length: count }, randomHex);

export const copy = (text: string) => navigator.clipboard.writeText(text);export const randomHex = () =>
  "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

export const generatePalette = (count = 5) =>
  Array.from({ length: count }, randomHex);

export const copy = (text: string) => navigator.clipboard.writeText(text);