import { MapContainer, TileLayer } from 'react-leaflet';
import EarthquakeMarker from './EarthquakeMarker';

const EarthquakeMap = ({ earthquakes }) => {
  return (
    <div className="h-screen w-full">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Earthquake Visualizer</h1>
          <p className="text-gray-600 mt-1">
            Real-time seismic activity from the past 24 hours • {earthquakes.length} earthquakes detected
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="h-[calc(100vh-80px)]">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="/images/MapTiles.jpg"
          />
          
          {earthquakes.map((earthquake, index) => (
            <EarthquakeMarker key={index} earthquake={earthquake} />
          ))}
        </MapContainer>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg z-[1000] max-w-xs">
        <h3 className="font-semibold mb-2">Magnitude Scale</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-red-200 border-2 border-red-500 mr-2"></div>
            <span>Major (5.0+)</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-200 border-2 border-yellow-500 mr-2"></div>
            <span>Moderate (3.0-4.9)</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-200 border-2 border-green-500 mr-2"></div>
            <span>Minor (&lt;3.0)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarthquakeMap;