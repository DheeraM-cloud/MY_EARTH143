const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-lg text-gray-600">Loading earthquake data...</p>
        <p className="text-sm text-gray-500 mt-2">Fetching latest seismic activity from USGS</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;