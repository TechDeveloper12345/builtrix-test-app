import React, { useMemo, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface Location {
    id: string;
    lat: number;
    lon: number;
    name: string;
    totalUsage: number;
    buildingName: string;
    fullAddress?: string;
}

const FitBounds: React.FC<{ locations: Location[] }> = ({ locations }) => {
    const map = useMap();

    useMemo(() => {
        if (locations.length > 0) {
            const bounds = locations.map((loc) => [loc.lat, loc.lon]) as [number, number][];
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [locations, map]);

    return null;
};

const MapComponent: React.FC<{ locations: Location[] }> = ({ locations }) => {
    if (locations.length === 0) return null;

    const totalUsages = locations.map((l) => l.totalUsage);
    const mintotalUsage = Math.min(...totalUsages);
    const maxtotalUsage = Math.max(...totalUsages);
    const range = maxtotalUsage - mintotalUsage;

    const lowThreshold = mintotalUsage + range / 3;
    const highThreshold = mintotalUsage + (2 * range) / 3;

    return (
        <MapContainer
            center={[0, 0]} // Temporary center, will be overridden by FitBounds
            zoom={11}
            style={{ height: "400px", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FitBounds locations={locations} />

            {locations.map((loc) => {
                let color = "green";
                if (loc.totalUsage > highThreshold) {
                    color = "red";
                } else if (loc.totalUsage > lowThreshold) {
                    color = "yellow";
                }

                const radius = Math.sqrt(loc.totalUsage) * 0.01;

                // Use a ref to control the tooltip programmatically
                const tooltipRef = useRef<any>(null);

                return (
                    <CircleMarker
                        key={loc.id}
                        center={[loc.lat, loc.lon]}
                        radius={radius}
                        pathOptions={{
                            color,
                            fillColor: color,
                            fillOpacity: 1,
                        }}
                        eventHandlers={{
                            mouseover: (e) => {
                                if (tooltipRef.current) {
                                    tooltipRef.current.openOn(e.target._map);
                                }
                            },
                            mouseout: (e) => {
                                if (tooltipRef.current) {
                                    tooltipRef.current.remove();
                                }
                            },
                        }}
                    >
                        <Tooltip
                            ref={tooltipRef}
                            direction="top"
                            offset={[0, -radius]}
                            permanent={false}
                            sticky
                        >
                            <strong>{loc.name}</strong>
                            <br />
                            Annual totalUsage: {loc.totalUsage} kWh
                            <br />
                            name: {loc.buildingName}
                            <br />
                            address: {loc.fullAddress}
                        </Tooltip>
                    </CircleMarker>
                );
            })}
        </MapContainer>
    );
};

export default MapComponent;
