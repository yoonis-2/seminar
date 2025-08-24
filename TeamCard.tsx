import React from 'react';
import { TeamMember } from '../types';

interface TeamCardProps {
  member: TeamMember;
}

const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-64 object-cover"
        />
      </div>
      
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {member.name}
        </h3>
        
        <p className="text-indigo-600 font-medium mb-3">
          {member.role}
        </p>
        
        {member.bio && (
          <p className="text-gray-600 text-sm">
            {member.bio}
          </p>
        )}
      </div>
    </div>
  );
};

export default TeamCard;