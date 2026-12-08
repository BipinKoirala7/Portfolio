import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { IntroLoader } from "@/components/IntroLoader";
import { IntroProvider } from "@/components/provider/IntroProvider";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Bipin Koirala",
  description: "...",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${nunito.className} h-full antialiased`}
    >
      <body className="min-h-full flex">
        <IntroProvider>
          <IntroLoader />
          {children}
        </IntroProvider>
      </body>
    </html>
  );
}
