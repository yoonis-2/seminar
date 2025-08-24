import React, { useState } from 'react';
import { Search, GraduationCap } from 'lucide-react';
import { validateStudentId } from '../utils/validation';

interface HomePageProps {
  onSearch: (id: string) => void;
  isLoading: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ onSearch, isLoading }) => {
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateStudentId(studentId);
    if (!validation.isValid) {
      setError(validation.message || 'Please enter a valid ID');
      return;
    }
    
    setError('');
    onSearch(studentId.trim());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentId(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-[calc(100vh-120px)] p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Check Your Results
            </h2>
            <p className="text-gray-600">
              Enter your student ID number to view your exam results
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="studentId" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Student ID Number
              </label>
              <input
                type="text"
                id="studentId"
                value={studentId}
                onChange={handleInputChange}
                placeholder="Enter ID Number"
                className={`w-full px-4 py-3 border rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                  error 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                disabled={isLoading}
                aria-describedby={error ? 'error-message' : undefined}
                aria-invalid={error ? 'true' : 'false'}
                autoComplete="off"
              />
              {error && (
                <p 
                  id="error-message" 
                  className="mt-2 text-sm text-red-600" 
                  role="alert"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !studentId.trim()}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              aria-label="Check exam result"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Checking...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Search className="h-5 w-5 mr-2" />
                  Check Result
                </div>
              )}
            </button>
          </form>

          {/* Sample IDs for demo */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Sample IDs for Demo:</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <button
                onClick={() => setStudentId('EXAM-2025-000123')}
                className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                disabled={isLoading}
              >
                EXAM-2025-000123
              </button>
              <button
                onClick={() => setStudentId('EXAM-2025-000456')}
                className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                disabled={isLoading}
              >
                EXAM-2025-000456
              </button>
              <button
                onClick={() => setStudentId('STU123456')}
                className="block w-full text-left px-2 py-1 rounded hover:bg-gray-100 transition-colors"
                disabled={isLoading}
              >
                STU123456
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;