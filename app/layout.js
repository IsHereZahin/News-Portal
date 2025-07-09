import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import "./globals.css";

export const metadata = {
  title: "The News Island",
  description: "A news application built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children, modal }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        {modal}
        <Header />
        <Marquee />
        {children}
        <Footer />
      </body>
    </html>
  );
}
