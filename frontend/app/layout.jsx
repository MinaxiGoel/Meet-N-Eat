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

// Microsoft Clarity (visitor analytics).
const CLARITY = `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zxg7sioa01");`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: CLARITY }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
