import "@fontsource-variable/inter";
import "./style.css";
export const metadata = {
  openGraph: {
    type: "website",
    siteName: "Trading Academy",
    title: "Trading Academy | Learn to trade step by step",
    description:
      "Explore three beginner courses on markets, chart reading and risk management in Nigeria, South Africa and Kenya.",
  },
  title: "Trading Academy | Online courses for beginners",
  description:
    "Learn market basics, chart reading and risk management in three beginner-friendly online courses.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
