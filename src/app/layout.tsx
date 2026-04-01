import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";

export const metadata: Metadata = {
  title: "الموثوق للعقارات | Trusted Real Estate - عقارات عُمان",
  description:
    "الموثوق للعقارات - شريكك الموثوق في سوق العقارات العُماني. بيع، شراء، تأجير، وساطة عقارية، تسويق، وإدارة مباني في سلطنة عُمان.",
  keywords:
    "عقارات عُمان, شقق للبيع مسقط, فلل للإيجار, أراضي عُمان, الموثوق للعقارات, Oman real estate, Muscat property",
  openGraph: {
    title: "الموثوق للعقارات | Trusted Real Estate",
    description: "شريكك الموثوق في سوق العقارات العُماني",
    locale: "ar_OM",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-arabic antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileBottomBar />
      </body>
    </html>
  );
}
