import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ambre | Heat pumps, priced in two minutes",
  icons: { icon: [{ url: "icon.svg", type: "image/svg+xml" }] },
  description: "A concept heat pump website by CreativeIyke. See your grant, price and saving in two minutes.",
};
export const viewport: Viewport = { themeColor: "#0b1622", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <head>
        <meta
          name="claude:search"
          content="A concept homepage for Ambre, a fictional UK heat pump installer, designed and built by CreativeIyke. Visitors check their home in three steps to see their grant, price and saving, then scroll through room-by-room warmth, a five-day install story, an itemised quote and aftercare. Dark, cinematic product site with real photography, in the style of award-winning energy websites."
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
