// File: e.g., client/src/utils/cn.js OR template2/src/utils/cn.js
// A utility to help with conditional Tailwind classes
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
