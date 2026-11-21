import { useRouter } from "next/router";
import L from "leaflet";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const getAssetUrl = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: getAssetUrl(markerIcon2x),
  iconUrl: getAssetUrl(markerIcon),
  shadowUrl: getAssetUrl(markerShadow),
});

type Place = {
  id: string;
  name: string;
  slug: string;
  location: {
    latitude: number;
    longitude: number;
  };
};

export type MapProps = {
  places?: Place[];
};

const Map = ({ places }: MapProps) => {
  const router = useRouter();

  return (
    <MapContainer
      center={[0, 0]}
      zoom={4}
      style={{ height: "100%", width: "100%" }}
      minZoom={3}
      maxBounds={[
        [-90, -180],
        [90, 180],
      ]}
      maxBoundsViscosity={1}
    >
      <TileLayer
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {places?.map(({ id, slug, name, location }) => (
        <Marker
          key={`place-${id}`}
          position={[location.latitude, location.longitude]}
          title={name}
          eventHandlers={{
            click: () => {
              router.push(`/place/${slug}`);
            },
          }}
        />
      ))}
    </MapContainer>
  );
};

export default Map;
