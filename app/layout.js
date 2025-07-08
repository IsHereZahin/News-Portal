import localFont from "next/font/local";
import "./globals.css";

export const metadata = {
  title: "News Portal",
  description: "A News Portal application built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
