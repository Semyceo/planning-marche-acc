import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]): string => clsx(inputs);

export const truncate = (s: string, n = 80): string =>
  s.length > n ? s.slice(0, n - 1) + "…" : s;

export const capitalize = (s: string): string =>
  s.charAt(0).toUpperCase() + s.slice(1);

export const initials = (firstName: string, lastName: string): string =>
  `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
