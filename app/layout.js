import "./globals.css";

export default async function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        {children}
      </body>
    </html>
  );
}