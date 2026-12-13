import "@fontsource-variable/dm-sans";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Navbar } from "@/components/custom/navbar";
import { Providers } from "@/components/providers";

export const metadata = {
  title: "Interview Archive",
  description:
    "Practice technical interview questions, compare answers and share questions with the community.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          {children}
        </Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
