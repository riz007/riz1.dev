import { ogCard } from "../../../../lib/og";

export { contentType, size } from "../../../../lib/og";
export const alt = "Tuktuk Rush privacy policy";

export default function OGImage() {
  return ogCard({
    file: "~/tuktuk-rush/privacy",
    title: "Tuktuk Rush privacy policy",
    subtitle: "No accounts, no ads, no analytics",
    meta: "By Riz1 Games",
  });
}
