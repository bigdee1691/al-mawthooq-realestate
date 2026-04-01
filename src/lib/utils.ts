import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = "OMR"): string {
  return new Intl.NumberFormat("ar-OM", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("ar-OM").format(num);
}

export function getWhatsAppLink(
  phone: string = "96890220221",
  message: string = "مرحباً، أرغب في الاستفسار عن العقارات المتاحة"
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppPropertyLink(
  propertyTitle: string,
  phone: string = "96890220221"
): string {
  const message = `مرحباً، أرغب في الاستفسار عن العقار: ${propertyTitle}`;
  return getWhatsAppLink(phone, message);
}
