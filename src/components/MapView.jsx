import { useEffect, useRef, useState } from "react";
import { Map, Marker, NavigationControl, Popup, setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";

const HO_CHI_MINH_CITY = [106.6297, 10.8231];

setWorkerUrl(workerUrl);

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const [mapError, setMapError] = useState("");

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const map = new Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: HO_CHI_MINH_CITY,
      zoom: 14,
    });
    const marker = new Marker({ color: "#e63946" })
      .setLngLat(HO_CHI_MINH_CITY)
      .setPopup(new Popup().setText("Thành phố Hồ Chí Minh"))
      .addTo(map);

    function handleMapClick(event) {
      const { lng, lat } = event.lngLat;
      marker
        .setLngLat([lng, lat])
        .setPopup(new Popup().setText("Vị trí đã chọn"));
      callbackRef.current?.({ lng, lat });
    }

    function handleMapError(event) {
      setMapError(
        event.error.message
          ? `Không thể tải bản đồ: ${event.error.message}`
          : "Không thể tải bản đồ. Hãy kiểm tra kết nối Internet.",
      );
    }

    map.addControl(new NavigationControl(), "top-right");
    map.on("click", handleMapClick);
    map.on("error", handleMapError);

    return () => {
      map.off("click", handleMapClick);
      map.off("error", handleMapError);
      marker.remove();
      map.remove();
    };
  }, []);

  return (
    <>
      {mapError && <p className="map-notice" role="alert">{mapError}</p>}
      <div
        ref={containerRef}
        className="map-container"
        aria-label="Bản đồ chọn vị trí"
      />
    </>
  );
}

export default MapView;
