import "./globals.css";

export const metadata = {
  title: "Lineator Prompt Machine",
  description: "Lineator Prompt Machine infrastructure foundation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
