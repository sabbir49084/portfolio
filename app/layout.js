import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Full-stack Portfolio",
  description: "Digital Marketing, Software Development & Ethical Hacking",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-black text-black dark:text-white transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <div className="flex flex-col min-h-screen">
            <Navbar />
            
            {/* children এর মাধ্যমে মেইন কন্টেন্ট দেখা যাবে */}
            <main className="flex-grow">
              {children}
            </main>

            {/* হোম পেজসহ সব পেজের লাস্টে ফুটার থাকবে */}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}