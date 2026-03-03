import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerif = Noto_Serif({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Phương Pháp Phân Định I-Nhã & Quy Trình 11 Bước Ra Quyết Định",
  description:
    "Báo cáo nghiên cứu chuyên sâu về phương pháp phân định I-Nhã (Ignatian Discernment) và quy trình 11 bước ra quyết định theo truyền thống Linh Thao của Thánh I-Nhã Loyola.",
  keywords: [
    "Phân định I-Nhã",
    "Ignatian Discernment",
    "11 bước ra quyết định",
    "Linh Thao",
    "Thánh I-Nhã Loyola",
    "Spiritual Exercises",
  ],
  authors: [{ name: "Nghiên cứu học thuật" }],
  openGraph: {
    title: "Phương Pháp Phân Định I-Nhã & Quy Trình 11 Bước Ra Quyết Định",
    description: "Báo cáo nghiên cứu về phân định I-Nhã và 11 bước ra quyết định theo linh đạo Ignatian.",
    type: "website",
    locale: "vi_VN",
    url: "https://minhchu11buoc.vercel.app/", /* Giả định một placeholder URL nếu user triển khai sau này */
    siteName: "11 Bước Phân Định",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phân Định I-Nhã & Quy Trình 11 Bước",
    description: "Nghiên cứu quá trình ra quyết định theo truyền thống Linh Thao I-Nhã.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${notoSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
