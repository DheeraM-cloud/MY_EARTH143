import { CircleMarker, Popup } from 'react-leaflet';

const EarthquakeMarker = ({ earthquake }) => {
  const { geometry, properties } = earthquake;
  const [longitude, latitude] = geometry.coordinates;
  const { mag, place, time, url } = properties;

  // Determine marker color and size based on magnitude
  const getMarkerStyle = (magnitude) => {
    if (magnitude >= 5.0) {
      return { color: '#ef4444', fillColor: '#fee2e2', radius: 12 }; // Red for major
    } else if (magnitude >= 3.0) {
      return { color: '#f59e0b', fillColor: '#fef3c7', radius: 8 }; // Yellow for moderate
    } else {
      return { color: '#10b981', fillColor: '#d1fae5', radius: 5 }; // Green for minor
    }
  };

  const markerStyle = getMarkerStyle(mag);
  const formattedTime = new Date(time).toLocaleString();

  return (
    <CircleMarker
      center={[latitude, longitude]}
      radius={markerStyle.radius}
      pathOptions={{
        color: markerStyle.color,
        fillColor: markerStyle.fillColor,
        fillOpacity: 0.7,
        weight: 2,
      }}
    >
      <Popup>
        <div className="p-2 min-w-[200px]">
          <h3 className="font-semibold text-lg mb-2">
            Magnitude {mag?.toFixed(1) || 'Unknown'}
          </h3>
          <div className="space-y-1 text-sm">
            <p><strong>Location:</strong> {place || 'Unknown location'}</p>
            <p><strong>Time:</strong> {formattedTime}</p>
            <p><strong>Coordinates:</strong> {latitude.toFixed(3)}, {longitude.toFixed(3)}</p>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-blue-600 hover:text-blue-800 underline"
              >
                View Details on USGS
              </a>
            )}
          </div>
        </div>
      </Popup>
    </CircleMarker>
  );
};

export default EarthquakeMarker;