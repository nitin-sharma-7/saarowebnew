import Layout from "../components/layout/Layout";
import "@/styles/globals.css";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Saaro Health | Book Free Appointment",
  description: "Find top doctors, compare treatments, and book a free appointment with Saaro Health.",
};

export const viewport = {
  themeColor: "#8F6CB4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}