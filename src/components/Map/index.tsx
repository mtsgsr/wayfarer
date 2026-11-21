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

const MAPBOX_API_KEY = process.env.NEXT_PUBLIC_MAPBOX_API_KEY;
const MAPBOX_USERID = process.env.NEXT_PUBLIC_MAPBOX_USERID;
const MAPBOX_STYLEID = process.env.NEXT_PUBLIC_MAPBOX_STYLEID;

const CustomTileLayer = () => {
  return MAPBOX_API_KEY && MAPBOX_USERID && MAPBOX_STYLEID ? (
    <TileLayer
      attribution='© <a href="https://apps.mapbox.com/feedback/">Mapbox</a> © <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url={`https://api.mapbox.com/styles/v1/${MAPBOX_USERID}/${MAPBOX_STYLEID}/tiles/256/{z}/{x}/{y}@2x?access_token=${MAPBOX_API_KEY}`}
    />
  ) : (
    <TileLayer
      attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
  );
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
      <CustomTileLayer />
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
