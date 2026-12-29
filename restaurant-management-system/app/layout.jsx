import "./globals.css";

export const metadata = {
  title: "LAYALI | Arabian Kitchen & Grill",
  description: "An elevated Arabian dining experience. Explore mandi, charcoal grills and signature mezze at LAYALI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
