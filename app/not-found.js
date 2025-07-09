import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import { getDictionary } from "./[lang]/dictionaries";

export default async function NotFound() {
  const lang = "en";
  const dictionary = await getDictionary(lang);

  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        <Header dictionary={dictionary} lang={lang} />
        <Marquee dictionary={dictionary} />
        <section className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
          <div className="max-w-xl text-center">
            <h1 className="text-7xl font-bold text-gray-900 mb-4">404!</h1>
            <p className="text-2xl text-gray-700 mb-6">
              The page you are looking for is not found!
            </p>
          </div>
        </section>
        <Footer dictionary={dictionary} />
      </body>
    </html>
  );
}
