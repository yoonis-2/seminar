import React from 'react';
import { gradeRanges } from '../data/mockData';
import { getGradeColor } from '../utils/validation';

const GradeLegend: React.FC = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-6 mt-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Legend</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {gradeRanges.map((item) => (
          <div key={item.grade} className="text-center">
            <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getGradeColor(item.grade)} mb-1`}>
              {item.grade}
            </div>
            <div className="text-xs text-gray-600">
              <div>{item.range}%</div>
              <div className="font-medium">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradeLegend;