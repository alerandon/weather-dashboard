import type React from "react";

interface IStatusDisplayProps {
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const StatusDisplay: React.FC<IStatusDisplayProps> = ({
  loading,
  error,
  refetch,
}) => {
  if (loading) {
    return (
      <div className="text-center py-10">
        <p className="text-lg font-semibold text-gray-900">Loading data...</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mt-4" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 bg-red-100 text-red-700 rounded-lg">
        <p className="font-bold">An error occurred:</p>
        <p>{error}. Please try refreshing the data or changing the filters.</p>
        <button
          type="button"
          onClick={refetch}
          className="mt-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return null;
};

export default StatusDisplay;
