import "./globals.css";

export const metadata = {
  title: "SigmaCore API",
  description: "SigmaCore backend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
