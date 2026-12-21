import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veluna | Cuidar de você, de verdade, em cada detalhe",
  description:
    "Skincare e cosméticos coreanos selecionados com calma. Cuidar de você, de verdade, em cada detalhe.",
  keywords: ["cosméticos coreanos", "k-beauty", "skincare", "beleza coreana"],
  openGraph: {
    title: "Veluna",
    description: "Cuidar de você, de verdade, em cada detalhe.",
    type: "website",
    locale: "pt_BR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
