import React, { useState, useEffect } from "react";
import "../styles/Map.css";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const defaultCenter = [50.5653, 9.6873]; //centered on hs fulda by default
const mapContainerStyle = { 
    width: "90%",
    height: "80vh",
    margin: "0 auto",
    marginBottom: "20px",
};

const Map = ({listing}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

    const map = L.map("map").setView(defaultCenter, 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

      const customIcon = L.icon({
          iconUrl: listing.media?.[0]?.path.includes("exampleBuilding.jpg")? 
              window.location.origin + "/" + listing.media?.[0]?.path : 
              window.location.origin + "/api/media?id=" + listing.media?.[0]?.id,
          iconSize: [50, 50],
          iconAnchor: [25, 50],
          popupAnchor: [0, -50],
      });

      const leafletMarker = L.marker([listing.lat, listing.lon], { icon: customIcon}).addTo(map);
      leafletMarker.bindTooltip(listing.title, {
          permanent: false,
          direction: "top"
      });
    
    const hsIcon = L.icon({
        iconUrl: window.location.origin + "/pictures/HSFuldaLogo.jpg",
        iconSize: [50, 50],
        iconAnchor: [25, 50],
        popupAnchor: [0, -50],
    });

    const hsFuldaMarker = L.marker(defaultCenter, { icon: hsIcon }).addTo(map);
    hsFuldaMarker.bindTooltip("Hochschule Fulda", {
        permanent: false,
        direction: "top"
    });

    setIsLoading(false);

    //Unmnount cleanup
    return () => {
        map.remove();
    };
}, []);
  
  return (
      <div class="test">
          {isLoading && (<p class="LoadingMap">Map is  loading...</p>)}
          <div id='map' style={mapContainerStyle}></div>
      </div>
  );        
};

export default Map;
