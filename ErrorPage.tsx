import React from 'react';
import { AlertCircle, Home } from 'lucide-react';

interface ErrorPageProps {
  message: string;
  onBack: () => void;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ message, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md w-full">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 rounded-full p-4">
            <AlertCircle className="h-12 w-12 text-red-600" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Result Not Found
        </h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed" role="alert">
          {message}
        </p>
        
        <button
          onClick={onBack}
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Go back to search"
        >
          <Home className="h-5 w-5 mr-2" />
          Back to Search
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;