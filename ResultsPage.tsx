import React from 'react';
import { GraduationCap, School, MapPin, Calendar, User, Users } from 'lucide-react';
import { Student } from '../types';
import { getGradeColor, getStatusColor } from '../utils/validation';
import ResultActions from './ResultActions';
import GradeLegend from './GradeLegend';

interface ResultsPageProps {
  student: Student;
  onBack: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ student, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8 print:mb-6">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="h-10 w-10 text-green-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
          </div>
          <p className="text-gray-600">Official examination results</p>
        </header>

        {/* Student Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {student.fullName}
              </h2>
              <p className="text-gray-600">Student ID: {student.id}</p>
            </div>
            
            <div className={`inline-flex px-6 py-3 rounded-full text-xl font-bold border-2 ${getGradeColor(student.overallGrade)}`}>
              Overall Grade: {student.overallGrade}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Mother's Name</p>
                  <p className="font-medium text-gray-900">{student.motherName}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <School className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">School</p>
                  <p className="font-medium text-gray-900">{student.schoolName}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium text-gray-900">{student.schoolLocation}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Exam Session</p>
                  <p className="font-medium text-gray-900">{student.examSession}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="px-8 py-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">Subject-wise Results</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Marks
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {student.subjects.map((subject, index) => (
                  <tr key={subject.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {subject.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-900 font-medium">
                      {subject.marks ? `${subject.marks}/100` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-center text-sm">
                      <span className={getStatusColor(subject.status)}>
                        {subject.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Grade Legend */}
        <GradeLegend />

        {/* Action Buttons */}
        <ResultActions studentId={student.id} onBack={onBack} />

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm print:hidden">
          <p>© 2025 Exam Board. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default ResultsPage;