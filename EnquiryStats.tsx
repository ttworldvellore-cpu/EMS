import { Enquiry } from '../types/enquiry';

interface EnquiryStatsProps {
  enquiries: Enquiry[];
}

export function EnquiryStats({ enquiries }: EnquiryStatsProps) {
  const stats = {
    total: enquiries.length,
    new: enquiries.filter(e => e.status === 'new').length,
    processing: enquiries.filter(e => e.status === 'processing').length,
    succeeded: enquiries.filter(e => e.status === 'succeeded').length,
    cancelled: enquiries.filter(e => e.status === 'cancelled').length,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <div className="bg-blue-600 rounded-lg p-6">
        <p className="text-white text-xs mb-2 uppercase tracking-wide">Total Enquiries</p>
        <p className="text-white text-5xl">{stats.total}</p>
      </div>

      <div className="bg-green-600 rounded-lg p-6">
        <p className="text-white text-xs mb-2 uppercase tracking-wide">New Enquiries</p>
        <p className="text-white text-5xl">{stats.new}</p>
      </div>

      <div className="bg-yellow-600 rounded-lg p-6">
        <p className="text-white text-xs mb-2 uppercase tracking-wide">Processing</p>
        <p className="text-white text-5xl">{stats.processing}</p>
      </div>

      <div className="bg-teal-600 rounded-lg p-6">
        <p className="text-white text-xs mb-2 uppercase tracking-wide">Succeeded</p>
        <p className="text-white text-5xl">{stats.succeeded}</p>
      </div>

      <div className="bg-red-600 rounded-lg p-6">
        <p className="text-white text-xs mb-2 uppercase tracking-wide">Cancelled</p>
        <p className="text-white text-5xl">{stats.cancelled}</p>
      </div>
    </div>
  );
}