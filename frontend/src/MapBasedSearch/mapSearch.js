import React, { useState, useEffect } from "react";
import { getAllListings } from "../listings";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const mapContainerStyle = { width: "100%", height: "500px" };
const defaultCenter = [50.5526, 9.6752]; //centered on middle of fulda by default

function MapSearch() {
    const [listings, setListings] = useState([]);
    const [markers, setMarkers] = useState([]);

    useEffect(() => {
        const loadListings = async () => {
              const data = await getAllListings();
              setListings(data);
        };
        loadListings();
    }, []);

    useEffect(() => {
        const fetchCoordinates = async () => {
            try {
                const geocodedListings = await Promise.all(
                    listings.map(async (listing) => {
                        const response = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(listing.address)}`);
                        const data = await response.json();
                        if (data.features.length > 0) {
                            const [lon, lat] = data.features[0].geometry.coordinates;
                            return { id: listing.listingID, lat: parseFloat(lat), lng: parseFloat(lon), address: listing.address, mediaId: listing.media?.[0]?.id, icon: listing.media?.[0]?.path };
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
                iconUrl: marker.icon.includes("exampleBuilding.jpg")? window.location.origin + "/" + marker.icon : window.location.origin + "/api/media?id=" + marker.mediaId,
                iconSize: [50, 50],
                iconAnchor: [25, 50],
                popupAnchor: [0, -50],
            });

            L.marker([marker.lat, marker.lng], { icon: customIcon})
            .bindPopup(marker.address)
            .addTo(map);
        });

        //Unmnount clenaup
        return () => {
            map.remove();
        };
    }, [markers]);

    return <div id="map" style={mapContainerStyle}></div>;
}

export default MapSearch;
