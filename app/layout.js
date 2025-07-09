import "./globals.css";

export const metadata = {
  title: "The News Island",
  description: "A news application built with Next.js and Tailwind CSS",
}

export default async function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        {children}
      </body>
    </html>
  );
}