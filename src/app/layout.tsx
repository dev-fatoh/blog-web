import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { AuthProvider } from "@/context/AuthContext";
import Providers from "./providers";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Provider } from "@/components/ui/provider";
import ScrollIndicator from "@/components/ui/scroll-indicator";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Creative Thought Agency",
  description: "We create digital ideas that are bigger, bolder, braver and better",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.className}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Provider>
            <Providers>
              <AuthProvider>
                <div className="container">
                  <Navbar />
                  {children}
                  <Footer />
                </div>
                <ScrollIndicator />
              </AuthProvider>
            </Providers>
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
