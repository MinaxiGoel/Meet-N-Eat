import "./globals.css";

export const metadata = {
  title: "Meet-N-Eat — meet one new professional a month",
  description: "Each month we pair you with one professional, somewhere in the world, for a relaxed 30-minute video call.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf9f4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
