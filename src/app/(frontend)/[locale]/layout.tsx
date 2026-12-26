import { Bodoni_Moda, Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--bodoni" });
const sans = Geist({ subsets: ["latin"], variable: "--geist" });

export const metadata = { title: "Ismael Dan Lele Architectes" };

export default async function Layout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  return (
    <html lang={locale} className={display.variable + " " + sans.variable}>
      <body>{children}</body>
    </html>
  );
}
