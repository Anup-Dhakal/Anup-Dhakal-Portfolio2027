import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anup Dhakal — Independent Developer & Designer",
  description:
    "Anup Dhakal turns thoughtful ideas into clear, useful digital experiences, built with care from first sketch to final detail.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
