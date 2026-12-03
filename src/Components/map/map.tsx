import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon, LatLngTuple } from "leaflet";
import Routing from "../routingMachine";

const markerIcon = new Icon({
  iconUrl:
    "https://i.pinimg.com/236x/a1/45/bc/a145bca8abb5ddfff07cbb2b55d9f1af.jpg",
  iconSize: [38, 38], // icon size
});
const zoom = 13;

function LocationMarker({ location }: { location: LatLngTuple }) {
  const map = useMapEvents({});
  map.flyTo([location[0], location[1]], zoom);

  return (
    <Marker position={[location[0], location[1]]} icon={markerIcon}>
      <Popup>
        Thủ đô nước CHXCN Việt Nam <br /> Hồ Chí Minh muôn năm.
      </Popup>
    </Marker>
  );
}

function Map({ location }: { location: LatLngTuple }) {
  return (
    <div>
      <MapContainer
        center={[10.771695, 106.72794]}
        zoom={zoom}
        style={{ height: "100vh" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker location={location} />
        {window.location.href.includes("/user/post-add") ? <></> : <Routing />}
      </MapContainer>
    </div>
  );
}

export default Map;
