import "./globals.css";

export const metadata = {
  title: "Happy Mother's Day — A Digital Gift of Love",
  description:
    "A deeply personal Mother's Day tribute. A cinematic, emotional digital gift celebrating the most beautiful souls in my life — Aai, Mummy & Mai.",
  keywords: ["Mother's Day", "tribute", "love", "emotional", "gift", "memories"],
  openGraph: {
    title: "Happy Mother's Day ❤️",
    description: "A digital gift of love for the most beautiful souls in my life.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FBF9F5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
