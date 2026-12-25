import "./globals.css";
import QueryProvider from "../providers/QueryProvider";

export const metadata = {
  title: "Menyu",
  description: "A modern menu app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
