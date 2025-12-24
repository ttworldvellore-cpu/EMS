import { useState } from 'react';
import { Enquiry, EnquiryStatus, EnquiryCategory } from '../types/enquiry';
import { Mail, Phone, Calendar, Trash2, ChevronDown, ChevronUp, Tag } from 'lucide-react';

interface EnquiryCardProps {
  enquiry: Enquiry;
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDelete: (id: string) => void;
}

const statusColors = {
  new: 'bg-green-100 text-green-800',
  processing: 'bg-yellow-100 text-yellow-800',
  succeeded: 'bg-teal-100 text-teal-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusLabels = {
  new: 'New',
  processing: 'Processing',
  succeeded: 'Succeeded',
  cancelled: 'Cancelled',
};

const categoryLabels: Record<EnquiryCategory, string> = {
  'ttworld': 'TT World',
  'thamizhan-matrimony': 'Thamizhan Matrimony',
  'talent-tech-manufacturing': 'Talent Tech Manufacturing',
  'tt-event': 'TT Event',
};

export function EnquiryCard({ enquiry, onUpdateStatus, onDelete }: EnquiryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-gray-900">{enquiry.name}</h3>
              <span className={`px-3 py-1 rounded-full text-sm ${statusColors[enquiry.status]}`}>
                {statusLabels[enquiry.status]}
              </span>
            </div>
            <p className="text-gray-700 mb-1">{enquiry.subject}</p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>{enquiry.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>{enquiry.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(enquiry.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            <span>{categoryLabels[enquiry.category]}</span>
          </div>
        </div>

        {isExpanded && (
          <div className="pt-4 border-t border-gray-200">
            <p className="text-gray-700 mb-4">Message:</p>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg mb-4">
              {enquiry.message}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="text-gray-700">Update Status:</label>
                <select
                  value={enquiry.status}
                  onChange={(e) => onUpdateStatus(enquiry.id, e.target.value as EnquiryStatus)}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="new">New</option>
                  <option value="processing">Processing</option>
                  <option value="succeeded">Succeeded</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this enquiry?')) {
                    onDelete(enquiry.id);
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}