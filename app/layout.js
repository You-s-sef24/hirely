import { Inter } from "next/font/google";
import "./globals.css";
import QueryProvider from "../providers/QueryProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

export const metadata = {
  title: "Hirely",
  description: "Explore Jobs",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {" "}
        <QueryProvider>
          <Navbar />
          <Toaster richColors position="top-center" />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
