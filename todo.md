# Earthquake Visualizer MVP Todo

## Core Features to Implement:
1. **Map Component** - Interactive map using react-leaflet
2. **Earthquake Data Fetching** - Fetch from USGS API (all_day.geojson)
3. **Earthquake Markers** - Display earthquakes as markers on map
4. **Earthquake Info** - Show magnitude, location, time when clicking markers
5. **Loading State** - Show loading indicator while fetching data
6. **Error Handling** - Display error messages for API failures
7. **Responsive Design** - Works on desktop and mobile

## Files to Create:
1. **index.html** - Update title for Earthquake Visualizer
2. **src/App.jsx** - Main app component with map and data fetching
3. **src/components/EarthquakeMap.jsx** - Map component with leaflet
4. **src/components/EarthquakeMarker.jsx** - Individual earthquake marker
5. **src/components/LoadingSpinner.jsx** - Loading indicator
6. **src/components/ErrorMessage.jsx** - Error display component
7. **package.json** - Add react-leaflet and leaflet dependencies

## Implementation Plan:
- Use React hooks (useState, useEffect) for state management
- Fetch earthquake data on component mount
- Display earthquakes as circle markers with size based on magnitude
- Color code markers by magnitude (green=low, yellow=medium, red=high)
- Show popup with earthquake details on marker click
- Handle loading and error states gracefully
- Responsive design with Tailwind CSS

## API Structure:
- USGS API returns GeoJSON with earthquake features
- Each feature has properties: mag, place, time, url
- Coordinates are in [longitude, latitude, depth] format