import type { Metadata } from "next";
import { AccessibilityPage } from "@/components/AccessibilityPage";

export const metadata: Metadata = {
  title: "Accessibility | ambre",
  description: "How the ambre site is built and tested for accessibility. Concept site by CreativeIyke.",
};

export default function Page() {
  return <AccessibilityPage axe="No issues found" />;
}
