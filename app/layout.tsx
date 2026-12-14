import "@fontsource-variable/inter";
import "./style.css";
export const metadata = {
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
