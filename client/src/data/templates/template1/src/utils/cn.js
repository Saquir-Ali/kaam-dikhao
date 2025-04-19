// A utility to help with conditional Tailwind classes
export function cn(...classes) {
    return classes.filter(Boolean).join(" ");
  }
  