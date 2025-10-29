import React, { useEffect, useState } from "react";

import Map, { Marker } from "react-map-gl/mapbox";  
import { RiUserLocationFill } from "react-icons/ri";

const API_KEY = "pk.eyJ1IjoiY2IyazEzIiwiYSI6ImNtZ..."; // your token

export default function MyMap() {
  const [viewport, setViewport] = useState({
    latitude: 37.7577,
    longitude: -122.4376,
    zoom: 8
  });

  return (
    <Map
      initialViewState={viewport}
      mapboxAccessToken={API_KEY}
      style={{ width: "100%", height: "500px" }}
      mapStyle="mapbox://styles/mapbox/streets-v11"
    >
      <Marker latitude={37.7577} longitude={-122.4376} anchor="bottom">
        <RiUserLocationFill size={24} color="red" />
      </Marker>
    </Map>
  );
}
