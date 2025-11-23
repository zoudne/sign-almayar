import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "الميار - منصة تخصيص التوقيعات",
  description: "منصة لتخصيص وتصدير توقيعات البريد الإلكتروني",
  icons: {
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  openGraph: {
    title: "الميار - منصة تخصيص التوقيعات",
    description: "منصة لتخصيص وتصدير توقيعات البريد الإلكتروني",
    images: [
      {
        url: '/logo.jpeg',
        width: 1200,
        height: 630,
        alt: 'الميار - منصة تخصيص التوقيعات',
      },
    ],
    type: 'website',
    locale: 'ar',
  },
  twitter: {
    card: 'summary_large_image',
    title: "الميار - منصة تخصيص التوقيعات",
    description: "منصة لتخصيص وتصدير توقيعات البريد الإلكتروني",
    images: ['/logo.jpeg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&display=swap" rel="stylesheet" />
        <link rel="icon" href="/logo.jpeg" type="image/jpeg" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
