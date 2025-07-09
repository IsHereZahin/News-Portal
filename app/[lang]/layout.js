import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import { getDictionary } from "./dictionaries";

export default async function RootLayout({ children, params: { lang }, modal }) {
  const dictionary = await getDictionary(lang);
  // console.log("Language:", lang);

  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        {modal}
        <Header dictionary={dictionary} lang={lang} />
        <Marquee dictionary={dictionary} />
        {children}
        <Footer dictionary={dictionary} />
      </body>
    </html>
  );
}