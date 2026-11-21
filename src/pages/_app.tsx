import { AppProps } from "next/app";
import Head from "next/head";
import { DefaultSeo } from "next-seo";
import "leaflet/dist/leaflet.css";

import GlobalStyles from "@/styles/global";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <DefaultSeo
        openGraph={{
          type: "website",
          locale: "pt_BR",
          url: "https://mtsgsr-worldmap.vercel.app/",
          siteName: "World Map",
        }}
        twitter={{
          handle: "@mtsgsr",
          site: "@site",
          cardType: "summary_large_image",
        }}
      />
      <GlobalStyles />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
