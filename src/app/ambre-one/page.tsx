import type { Metadata } from "next";
import { AmbreOnePage } from "@/components/AmbreOnePage";

export const metadata: Metadata = {
  title: "Ambre One | ambre heat pumps",
  description: "The Ambre One air source heat pump: quiet, sized to your home, in three finishes. Concept site by CreativeIyke.",
};

export default function Page() {
  return <AmbreOnePage />;
}
