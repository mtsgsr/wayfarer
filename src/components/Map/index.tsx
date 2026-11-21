import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";

import * as S from "./styles";

type Place = {
  id: string;
  name: string;
  slug: string;
  location: {
    latitude: number;
    longitude: number;
  };
  description?: {
    text: string;
  } | null;
  gallery?: {
    url: string;
  }[];
};

export type MapProps = {
  places?: Place[];
};

const createPinIcon = () =>
  L.divIcon({
    className: "custom-map-pin",
    html: `<div class="pin-wrapper"><span class="pin-pulse"></span><span class="pin-core"></span></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
  });

const Map = ({ places }: MapProps) => {
  const router = useRouter();
  const pinIcon = useMemo(() => createPinIcon(), []);

  return (
    <MapContainer
      center={[15, 0]}
      zoom={3}
      style={{ height: "100%", width: "100%" }}
      minZoom={3}
      zoomControl={false}
      maxBounds={[
        [-90, -180],
        [90, 180],
      ]}
      maxBoundsViscosity={1}
    >
      <ZoomControl position="bottomright" />
      <TileLayer
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {places?.map(({ id, slug, name, location, description, gallery }) => {
        const coverUrl = gallery?.[0]?.url;

        return (
          <Marker
            key={`place-${id}`}
            position={[location.latitude, location.longitude]}
            title={name}
            icon={pinIcon}
            eventHandlers={{
              mouseover: (event) => {
                event.target.openPopup();
              },
              click: () => {
                if (
                  typeof window !== "undefined" &&
                  window.matchMedia("(pointer: fine)").matches
                ) {
                  router.push(`/place/${slug}`);
                }
              },
            }}
          >
            <Popup>
              <S.PopupCard>
                {coverUrl && (
                  <S.PopupImage>
                    <Image
                      src={coverUrl}
                      alt={name}
                      width={268}
                      height={135}
                      sizes="268px"
                    />
                  </S.PopupImage>
                )}
                <S.PopupHeader>
                  <S.TitleDot aria-hidden="true" />
                  <S.PopupTitle>{name}</S.PopupTitle>
                </S.PopupHeader>
                <S.PopupBody>
                  {description?.text && (
                    <S.PopupExcerpt>{description.text}</S.PopupExcerpt>
                  )}
                  <S.PopupLink>
                    <Link href={`/place/${slug}`}>
                      <span>Open destination</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </S.PopupLink>
                </S.PopupBody>
              </S.PopupCard>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default Map;
