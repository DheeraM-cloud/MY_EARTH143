const ErrorMessage = ({ error, onRetry }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="text-center max-w-md">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-4">
          <h2 className="text-xl font-semibold mb-2">Unable to Load Earthquake Data</h2>
          <p className="text-sm mb-4">{error}</p>
          <button
            onClick={onRetry}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Try Again
          </button>
        </div>
        <p className="text-gray-500 text-sm">
          Please check your internet connection and try again.
        </p>
      </div>
    </div>
  );
};

export default ErrorMessage;