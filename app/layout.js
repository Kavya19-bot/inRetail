import "./globals.css";

export const metadata = {
  title: "BizPilot AI | Business Automation",
  description: "Your intelligent business management platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

