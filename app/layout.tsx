import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--fonte",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Malha, a esteira de crédito de uma rede de correspondentes",
  description:
    "Captura de propostas, esteira e checagem de CPF para uma rede de parceiros, com a base isolada por parceiro e o índice de duplicidade acima dela.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
