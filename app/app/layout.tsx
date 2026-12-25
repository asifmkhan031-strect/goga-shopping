
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GoGa Shopping",
  description: "Buy and sell products worldwide with GoGa Shopping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ur" dir="rtl">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
