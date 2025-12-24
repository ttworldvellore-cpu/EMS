import { Enquiry, EnquiryStatus } from '../types/enquiry';
import { EnquiryCard } from './EnquiryCard';

interface EnquiryListProps {
  enquiries: Enquiry[];
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDelete: (id: string) => void;
}

export function EnquiryList({ enquiries, onUpdateStatus, onDelete }: EnquiryListProps) {
  if (enquiries.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <p className="text-gray-500">No enquiries found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {enquiries.map((enquiry) => (
        <EnquiryCard
          key={enquiry.id}
          enquiry={enquiry}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
