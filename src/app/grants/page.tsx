import type { Metadata } from "next";
import { GrantsPage } from "@/components/GrantsPage";

export const metadata: Metadata = {
  title: "Heat pump grants | ambre",
  description: "Up to £9,000 off a heat pump through the Boiler Upgrade Scheme. Who can get it and how ambre applies for you. Concept site by CreativeIyke.",
};

export default function Page() {
  return <GrantsPage />;
}
