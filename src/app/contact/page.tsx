import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact | ambre",
  description: "Talk to a real person about a heat pump for your home. Concept site by CreativeIyke.",
};

export default function Page() {
  return <ContactPage />;
}
