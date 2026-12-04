import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const alt = "Subrat Ojha, software developer in Hyderabad";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard("Subrat Ojha");
}
