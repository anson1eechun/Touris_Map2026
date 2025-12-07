import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapProps {
    onMapLoad?: (map: mapboxgl.Map) => void;
}

const MapComponent: React.FC<MapProps> = ({ onMapLoad }) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = import.meta.env.VITE_MAPBOX_TOKEN;
        if (!token) {
            setError("Mapbox Token is missing. Please add VITE_MAPBOX_TOKEN to .env");
            return;
        }

        mapboxgl.accessToken = token;

        if (map.current) return;
        if (!mapContainer.current) return;

        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: [139.6917, 35.6895], // Tokyo
            zoom: 12,
            pitch: 45, // 3D view
        });

        map.current.on('load', () => {
            if (map.current && onMapLoad) {
                onMapLoad(map.current);

                // Add 3D buildings layer
                map.current.addLayer({
                    'id': 'add-3d-buildings',
                    'source': 'composite',
                    'source-layer': 'building',
                    'filter': ['==', 'extrude', 'true'],
                    'type': 'fill-extrusion',
                    'minzoom': 15,
                    'paint': {
                        'fill-extrusion-color': '#aaa',
                        'fill-extrusion-height': [
                            'interpolate', ['linear'], ['zoom'],
                            15, 0,
                            15.05, ['get', 'height']
                        ],
                        'fill-extrusion-base': [
                            'interpolate', ['linear'], ['zoom'],
                            15, 0,
                            15.05, ['get', 'min_height']
                        ],
                        'fill-extrusion-opacity': 0.6
                    }
                });
            }
        });

        return () => {
            // cleanup if needed
        }
    }, [onMapLoad]);

    if (error) {
        return (
            <div className="flex items-center justify-center h-full bg-slate-100 text-slate-800 p-4">
                <p>{error}</p>
            </div>
        )
    }

    return <div ref={mapContainer} className="w-full h-full" />;
};

export default MapComponent;
