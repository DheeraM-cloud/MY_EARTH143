import { useState, useEffect } from 'react';
import SimpleEarthquakeMap from './components/SimpleEarthquakeMap';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

const USGS_API_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEarthquakeData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(USGS_API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Filter out earthquakes without coordinates or magnitude
      const validEarthquakes = data.features.filter(
        earthquake => 
          earthquake.geometry && 
          earthquake.geometry.coordinates && 
          earthquake.properties.mag !== null
      );
      
      setEarthquakes(validEarthquakes);
    } catch (err) {
      console.error('Error fetching earthquake data:', err);
      setError(err.message || 'Failed to fetch earthquake data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEarthquakeData();
  }, []);

  const handleRetry = () => {
    fetchEarthquakeData();
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={handleRetry} />;
  }

  return <SimpleEarthquakeMap earthquakes={earthquakes} />;
}

export default App;