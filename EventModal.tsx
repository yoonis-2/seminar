import React from 'react';
import { X, Calendar, MapPin, Tag } from 'lucide-react';
import { Event } from '../types';

interface EventModalProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, isOpen, onClose }) => {
  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 object-cover rounded-t-xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors duration-200"
            aria-label="Close modal"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              event.category === 'event'
                ? 'bg-indigo-100 text-indigo-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}>
              {event.category === 'event' ? 'Event' : 'Seminar'}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {event.title}
          </h2>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-600">
              <Calendar className="h-5 w-5 mr-3" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-3" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Tag className="h-5 w-5 mr-3" />
              <span className="capitalize">{event.category}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {event.description}
            </p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Event Details</h3>
            <p className="text-gray-600 leading-relaxed">
              Join us for this exceptional {event.category} that promises to deliver valuable insights and networking opportunities. 
              Our expert team has carefully curated this experience to ensure maximum value for all participants. 
              Don't miss this opportunity to be part of something extraordinary.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium">
              Register Now
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;