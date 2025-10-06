import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Object Detection",
  description: "Real-time object detection using DETR and Hugging Face",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

