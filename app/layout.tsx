import type { Metadata } from "next";
import type { ReactNode } from "react";
import ClientOnly from "./client-only";
import "./globals.css";

export const metadata: Metadata = {
  title: "Links — Golf Sport Club",
  description: "Join weekly tee times, play friendly scrambles, and spend more time on the fairway.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ClientOnly>{children}</ClientOnly>
      </body>
    </html>
  );
}
