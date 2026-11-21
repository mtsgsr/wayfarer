import { AppProps } from "next/app";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { DefaultSeo } from "next-seo";
import "leaflet/dist/leaflet.css";

import GlobalStyles from "@/styles/global";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${inter.variable} ${plusJakartaSans.variable}`}
      style={{ height: "100%", fontFamily: inter.style.fontFamily }}
    >
      <DefaultSeo
        defaultTitle="Wayfarer"
        titleTemplate="%s · Wayfarer"
        openGraph={{
          type: "website",
          locale: "en_US",
          url: "https://mtsgsr-worldmap.vercel.app/",
          siteName: "Wayfarer",
        }}
        twitter={{
          handle: "@mtsgsr",
          cardType: "summary_large_image",
        }}
      />
      <GlobalStyles />
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
