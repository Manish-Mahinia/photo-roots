import type { Metadata } from "next";
import { MasonryGallery } from "@/components/home/MasonryGallery";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Selected work by ${SITE.name} — weddings, editorials, and brands.`,
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      <MasonryGallery />
    </div>
  );
}
