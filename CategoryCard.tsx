import { EnquiryCategory, Enquiry } from '../types/enquiry';
import { Plus } from 'lucide-react';

interface CategoryCardProps {
  category: EnquiryCategory;
  label: string;
  enquiries: Enquiry[];
  onClick: () => void;
  onAddEnquiry: () => void;
}

export function CategoryCard({ category, label, enquiries, onClick, onAddEnquiry }: CategoryCardProps) {
  const categoryEnquiries = enquiries.filter(enq => enq.category === category);
  
  const stats = {
    total: categoryEnquiries.length,
    new: categoryEnquiries.filter(e => e.status === 'new').length,
    processing: categoryEnquiries.filter(e => e.status === 'processing').length,
    succeeded: categoryEnquiries.filter(e => e.status === 'succeeded').length,
    cancelled: categoryEnquiries.filter(e => e.status === 'cancelled').length,
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent onClick when clicking the button
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    onClick();
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddEnquiry();
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900">{label}</h3>
        <button
          onClick={handleAddClick}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Enquiry
        </button>
      </div>
      
      <div className="grid grid-cols-5 gap-2">
        <div className="text-center p-2 bg-blue-50 rounded">
          <div className="text-lg text-blue-600 mb-1">{stats.total}</div>
          <div className="text-xs text-gray-600">Total</div>
        </div>
        <div className="text-center p-2 bg-green-50 rounded">
          <div className="text-lg text-green-600 mb-1">{stats.new}</div>
          <div className="text-xs text-gray-600">New</div>
        </div>
        <div className="text-center p-2 bg-yellow-50 rounded">
          <div className="text-lg text-yellow-600 mb-1">{stats.processing}</div>
          <div className="text-xs text-gray-600">Process</div>
        </div>
        <div className="text-center p-2 bg-teal-50 rounded">
          <div className="text-lg text-teal-600 mb-1">{stats.succeeded}</div>
          <div className="text-xs text-gray-600">Success</div>
        </div>
        <div className="text-center p-2 bg-red-50 rounded">
          <div className="text-lg text-red-600 mb-1">{stats.cancelled}</div>
          <div className="text-xs text-gray-600">Cancel</div>
        </div>
      </div>
    </div>
  );
}