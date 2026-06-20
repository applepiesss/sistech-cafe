import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Lexend, Parisienne } from "next/font/google";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const metadata = {
  title: "Sistech Cafe",
  description: "Local Coffee brewed by Extraordinary Women in Indonesia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${lexend.variable}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}