import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Future Voices",
  description:
    "Chat with the fine-tuned voices from each futuring performance by Halim Madi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
