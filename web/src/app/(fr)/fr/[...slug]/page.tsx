import { notFound } from "next/navigation";

/** Any French address that matches no page gets the French 404 page. */
export default function Missing() {
  notFound();
}
