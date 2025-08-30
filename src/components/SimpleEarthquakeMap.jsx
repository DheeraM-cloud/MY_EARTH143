import { useState } from 'react';

const SimpleEarthquakeMap = ({ earthquakes }) => {
  const [selectedEarthquake, setSelectedEarthquake] = useState(null);

  // Convert coordinates to screen positions (simple projection)
  const projectCoordinates = (longitude, latitude) => {
    // Simple equirectangular projection
    const x = ((longitude + 180) / 360) * 100;
    const y = ((90 - latitude) / 180) * 100;
    return { x, y };
  };

  const getMarkerStyle = (magnitude) => {
    if (magnitude >= 5.0) {
      return { 
        backgroundColor: '#ef4444', 
        borderColor: '#dc2626',
        size: 16 
      };
    } else if (magnitude >= 3.0) {
      return { 
        backgroundColor: '#f59e0b', 
        borderColor: '#d97706',
        size: 12 
      };
    } else {
      return { 
        backgroundColor: '#10b981', 
        borderColor: '#059669',
        size: 8 
      };
    }
  };

  return (
    <div className="h-screen w-full bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Earthquake Visualizer</h1>
          <p className="text-gray-600 mt-1">
            Real-time seismic activity from the past 24 hours • {earthquakes.length} earthquakes detected
          </p>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[calc(100vh-80px)] bg-blue-50 overflow-hidden">
        {/* World Map Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-blue-100 to-blue-200"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 70%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)
            `
          }}
        >
          {/* Grid lines for reference */}
          <div className="absolute inset-0">
            {/* Longitude lines */}
            {Array.from({ length: 13 }, (_, i) => (
              <div
                key={`lon-${i}`}
                className="absolute h-full border-l border-gray-300 opacity-30"
                style={{ left: `${(i * 100) / 12}%` }}
              />
            ))}
            {/* Latitude lines */}
            {Array.from({ length: 7 }, (_, i) => (
              <div
                key={`lat-${i}`}
                className="absolute w-full border-t border-gray-300 opacity-30"
                style={{ top: `${(i * 100) / 6}%` }}
              />
            ))}
          </div>

          {/* Earthquake Markers */}
          {earthquakes.map((earthquake, index) => {
            const { geometry, properties } = earthquake;
            const [longitude, latitude] = geometry.coordinates;
            const { mag, place, time } = properties;
            const position = projectCoordinates(longitude, latitude);
            const markerStyle = getMarkerStyle(mag);

            return (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform z-10"
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}%`,
                }}
                onClick={() => setSelectedEarthquake(earthquake)}
              >
                <div
                  className="rounded-full border-2 animate-pulse"
                  style={{
                    backgroundColor: markerStyle.backgroundColor,
                    borderColor: markerStyle.borderColor,
                    width: `${markerStyle.size}px`,
                    height: `${markerStyle.size}px`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg z-20 max-w-xs">
          <h3 className="font-semibold mb-2">Magnitude Scale</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-red-400 border-2 border-red-600 mr-2"></div>
              <span>Major (5.0+)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-yellow-400 border-2 border-yellow-600 mr-2"></div>
              <span>Moderate (3.0-4.9)</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-400 border-2 border-green-600 mr-2"></div>
              <span>Minor (&lt;3.0)</span>
            </div>
          </div>
        </div>

        {/* Earthquake Details Panel */}
        {selectedEarthquake && (
          <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg z-20 max-w-sm">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">
                Magnitude {selectedEarthquake.properties.mag?.toFixed(1) || 'Unknown'}
              </h3>
              <button
                onClick={() => setSelectedEarthquake(null)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-1 text-sm">
              <p><strong>Location:</strong> {selectedEarthquake.properties.place || 'Unknown location'}</p>
              <p><strong>Time:</strong> {new Date(selectedEarthquake.properties.time).toLocaleString()}</p>
              <p><strong>Coordinates:</strong> {selectedEarthquake.geometry.coordinates[1].toFixed(3)}, {selectedEarthquake.geometry.coordinates[0].toFixed(3)}</p>
              {selectedEarthquake.properties.url && (
                <a
                  href={selectedEarthquake.properties.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-blue-600 hover:text-blue-800 underline"
                >
                  View Details on USGS
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleEarthquakeMap;