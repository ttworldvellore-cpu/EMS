import { X } from 'lucide-react';
import { EnquiryCategory, Enquiry, EnquiryStatus } from '../types/enquiry';
import { EnquiryList } from './EnquiryList';
import { useState } from 'react';

interface CategoryModalProps {
  category: EnquiryCategory;
  label: string;
  enquiries: Enquiry[];
  onClose: () => void;
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDelete: (id: string) => void;
}

export function CategoryModal({ 
  category, 
  label, 
  enquiries, 
  onClose, 
  onUpdateStatus, 
  onDelete 
}: CategoryModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const categoryEnquiries = enquiries.filter(enq => enq.category === category);

  // Filter by search term
  const filteredEnquiries = categoryEnquiries.filter(enq => {
    const search = searchTerm.toLowerCase();
    return (
      enq.name.toLowerCase().includes(search) ||
      enq.email.toLowerCase().includes(search) ||
      enq.phone.toLowerCase().includes(search) ||
      enq.subject.toLowerCase().includes(search) ||
      enq.message.toLowerCase().includes(search)
    );
  });

  const stats = {
    total: categoryEnquiries.length,
    new: categoryEnquiries.filter(e => e.status === 'new').length,
    processing: categoryEnquiries.filter(e => e.status === 'processing').length,
    succeeded: categoryEnquiries.filter(e => e.status === 'succeeded').length,
    cancelled: categoryEnquiries.filter(e => e.status === 'cancelled').length,
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">{label}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {stats.total} {stats.total === 1 ? 'enquiry' : 'enquiries'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Stats */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl text-blue-600 mb-1">{stats.total}</div>
              <div className="text-xs text-gray-600">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-green-600 mb-1">{stats.new}</div>
              <div className="text-xs text-gray-600">New</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-yellow-600 mb-1">{stats.processing}</div>
              <div className="text-xs text-gray-600">Processing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-teal-600 mb-1">{stats.succeeded}</div>
              <div className="text-xs text-gray-600">Succeeded</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-red-600 mb-1">{stats.cancelled}</div>
              <div className="text-xs text-gray-600">Cancelled</div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-6 py-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search enquiries by name, email, phone, subject, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredEnquiries.length > 0 ? (
            <EnquiryList
              enquiries={filteredEnquiries}
              onUpdateStatus={onUpdateStatus}
              onDelete={onDelete}
            />
          ) : (
            <div className="text-center py-12 text-gray-500">
              {searchTerm ? `No enquiries found matching "${searchTerm}"` : `No enquiries found for ${label}`}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}