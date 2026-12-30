
import { useRef, useState } from "react";
import MapView from "./MapView";

function Footer({ selectedLocation, onLocationChange, onUseLocation }) {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");

  function handleFeedbackSubmit(event) {
    event.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setNotice("Vui lòng nhập góp ý trước khi gửi.");
      return;
    }

    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <section className="community-map" aria-labelledby="community-map-title">
          <div className="footer-section-heading">
            <div>
              <h2 id="community-map-title">Bản đồ cộng đồng</h2>
              <p>MapLibre · OpenStreetMap · Thành phố Hồ Chí Minh.</p>
            </div>
          </div>
          <div className="map-panel">
            <MapView onLocationChange={onLocationChange} />
            {selectedLocation ? (
              <div className="map-location-row">
                <p role="status">
                  Đã chọn: {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}
                </p>
                <button
                  type="button"
                  className="submit-post-btn"
                  onClick={() => onUseLocation(selectedLocation)}
                >
                  Sử dụng vị trí này cho bài đăng
                </button>
              </div>
            ) : (
              <p className="map-helper">Nhấn vào bản đồ để chọn vị trí.</p>
            )}
          </div>
        </section>
        <section className="footer-feedback" aria-label="Gửi góp ý">
          <p>© 2026 | Letters Social Mini - Trần Trung Thành </p>
          <form onSubmit={handleFeedbackSubmit} className="feedback-form">
            <input
              ref={feedbackRef}
              type="text"
              placeholder="Góp ý nhanh cho lớp học..."
              aria-label="Góp ý nhanh cho lớp học"
            />
            <button type="submit">Gửi góp ý</button>
          </form>
          {notice && <p className="feedback-notice" role="status">{notice}</p>}
        </section>
      </div>
    </footer>
  );
}
export default Footer;

