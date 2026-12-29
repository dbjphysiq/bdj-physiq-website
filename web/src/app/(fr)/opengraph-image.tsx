import { socialImage } from "@/lib/social-image";

export const alt = "DBJ PhysIQ Technologies : données, analyse et intelligence artificielle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return socialImage("fr");
}
