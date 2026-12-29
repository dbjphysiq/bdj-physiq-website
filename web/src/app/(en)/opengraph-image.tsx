import { socialImage } from "@/lib/social-image";

export const alt = "DBJ PhysIQ Technologies: data engineering, analytics, and artificial intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return socialImage("en");
}
