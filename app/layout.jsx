import './globals.css';

export const metadata = {
  title: 'Nitin Barad - Creative Web Designer & Developer',
  description:
    'Passionate web developer with 8+ years of experience, crafting engaging digital experiences using HTML, CSS, JavaScript, and Webflow.',
  icons: {
    icon: '/images/fav.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="w-mod-js">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css?family=Merriweather:300,300italic,400,400italic,700,700italic,900,900italic%7CBebas+Neue:300,400,500,600,700%7CBig+Shoulders:300,400,500,600,700,800,900%7CInter:400,500,600,700,800,900%7CSora:400,500,600,700,800"
          rel="stylesheet"
        />
        <link
          href="https://unpkg.com/lenis@1.3.15/dist/lenis.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
