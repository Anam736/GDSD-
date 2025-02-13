import React, { useState, useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useNavigate } from "react-router-dom";

const defaultCenter = [50.5653, 9.6873]; //centered on hs fulda by default
const mapContainerStyle = { 
    width: "90%",
    height: "80vh",
    margin: "0 auto",
    marginBottom: "20px",
};



const MapSearch = ({ listings }) => {
    const [markers, setMarkers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    const goToListing = (listingID) => {
        navigate("/listing/" + listingID);
    };

    useEffect(() => {
        const fetchCoordinates = async () => {
            try {
                const geocodedListings = await Promise.all(
                    listings.map(async (listing) => {
                        const response = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(listing.address)}`);
                        const data = await response.json();
                        if (data.features.length > 0) {
                            const [lon, lat] = data.features[0].geometry.coordinates;
                            return { 
                                id: listing.listingID, 
                                title: listing.title, 
                                lat: parseFloat(lat), 
                                lng: parseFloat(lon), 
                                mediaId: listing.media?.[0]?.id, 
                                icon: listing.media?.[0]?.path };
                        }
                        return null;
                    })
                );

                setMarkers(geocodedListings.filter((marker) => marker !== null));
            } catch (error) {
                console.error("Error getting address markers: ", error);
            }
        };
        if(listings.length > 0)
            fetchCoordinates();
    }, [listings]);

    useEffect(() => {
        if(markers.length == 0)
            return;

        const map = L.map("map").setView(defaultCenter, 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

        markers.forEach((marker) => {
            const customIcon = L.icon({
                iconUrl: marker.icon.includes("exampleBuilding.jpg")? 
                    window.location.origin + "/" + marker.icon : 
                    window.location.origin + "/api/media?id=" + marker.mediaId,
                iconSize: [50, 50],
                iconAnchor: [25, 50],
                popupAnchor: [0, -50],
            });

            const leafletMarker = L.marker([marker.lat, marker.lng], { icon: customIcon}).addTo(map);
            leafletMarker.bindTooltip(marker.title, {
                permanent: false,
                direction: "top"
            });
            leafletMarker.on("click", () => goToListing(marker.id));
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
    }, [markers]);

    return (
        <div class="test">
            {isLoading && (<p class="LoadingMap">Map is  loading...</p>)}
            <div id='map' style={mapContainerStyle}></div>
        </div>
    );        
};

export default MapSearch;
