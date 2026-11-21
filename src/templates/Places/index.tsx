import { useState } from "react";
import Link from "next/link";
import { NextSeo } from "next-seo";
import { Globe2Outline, PinOutline } from "@styled-icons/evaicons-outline";

import Gallery, { GalleryImage } from "@/components/Gallery";
import PageTopBar from "@/components/PageTopBar";

import * as S from "./styles";

export type PlaceTemplateProps = {
  place: {
    slug: string;
    name: string;
    location?: {
      latitude: number;
      longitude: number;
    } | null;
    description?: {
      html: string;
      text: string;
    } | null;
    gallery: GalleryImage[];
  };
};

const formatCoordinates = (latitude: number, longitude: number) => {
  const latDir = latitude >= 0 ? "N" : "S";
  const lngDir = longitude >= 0 ? "E" : "W";
  return `${Math.abs(latitude).toFixed(2)}° ${latDir}, ${Math.abs(
    longitude
  ).toFixed(2)}° ${lngDir}`;
};

export default function PlaceTemplate({ place }: PlaceTemplateProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const photoCount = place.gallery.length;

  return (
    <>
      <NextSeo title={place.name} description={place.description?.text || ""} />

      <PageTopBar
        badge={`${photoCount} ${photoCount === 1 ? "photo" : "photos"}`}
        disableEscape={isLightboxOpen}
      />

      <S.Wrapper>
        <S.Container>
          <S.InfoCard>
            {place.location && (
              <S.CoordsBadge>
                <PinOutline size={15} aria-hidden="true" />
                <span>
                  {formatCoordinates(
                    place.location.latitude,
                    place.location.longitude
                  )}
                </span>
              </S.CoordsBadge>
            )}
            <S.Heading>{place.name}</S.Heading>
            {place.description?.html && (
              <S.Body
                dangerouslySetInnerHTML={{
                  __html: place.description.html,
                }}
              />
            )}
          </S.InfoCard>

          {photoCount > 0 && (
            <S.GallerySection>
              <Gallery
                images={place.gallery}
                alt={place.name}
                onLightboxChange={setIsLightboxOpen}
              />
            </S.GallerySection>
          )}

          <S.BottomNav>
            <Link href="/">
              <Globe2Outline size={18} aria-hidden="true" />
              <span>All destinations</span>
            </Link>
          </S.BottomNav>
        </S.Container>
      </S.Wrapper>
    </>
  );
}
