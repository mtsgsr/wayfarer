import dynamic from "next/dynamic";
import Link from "next/link";
import { NextSeo } from "next-seo";

import { Globe2Outline, InfoOutline } from "@styled-icons/evaicons-outline";

import Loading from "@/components/Loading";
import { MapProps } from "@/components/Map";

import * as S from "./styles";

const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => <Loading />,
});

export default function HomeTemplate({ places }: MapProps) {
  const count = places?.length || 0;

  return (
    <>
      <NextSeo
        title="Wayfarer"
        titleTemplate="%s"
        description="Wayfarer is an interactive world map of travel destinations with photos and notes."
        canonical="https://mtsgsr-worldmap.vercel.app/"
      />
      <S.Header>
        <S.Brand>
          <S.BrandIcon aria-hidden="true">
            <Globe2Outline size={18} />
          </S.BrandIcon>
          <S.BrandTitle>Wayfarer</S.BrandTitle>
        </S.Brand>
        <S.Actions>
          <S.CountBadge>
            {count} {count === 1 ? "destination" : "destinations"}
          </S.CountBadge>
          <S.AboutLink>
            <Link href="/about" aria-label="About this project">
              <InfoOutline size={18} aria-hidden="true" />
              <span>About</span>
            </Link>
          </S.AboutLink>
        </S.Actions>
      </S.Header>
      <Map places={places} />
    </>
  );
}
