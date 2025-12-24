export type EnquiryStatus = 'new' | 'processing' | 'succeeded' | 'cancelled';

export type EnquiryCategory = 
  | 'ttworld' 
  | 'thamizhan_matrimony' 
  | 'talenttechmanufacturing' 
  | 'tt_event' 
  | 'tt_recruiters'
  | 'bookings'
  | 'e_savai'
  | 'print_copies';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  category: EnquiryCategory;
  createdAt: string;
}

// Schema to Label mapping
export const SCHEMA_LABELS: Record<EnquiryCategory, string> = {
  ttworld: 'TT World',
  thamizhan_matrimony: 'Thamizhan Matrimony',
  talenttechmanufacturing: 'Talent Tech Manufacturing',
  tt_event: 'TT Event',
  tt_recruiters: 'TT Recruiters',
  bookings: 'Bookings',
  e_savai: 'E-Savai',
  print_copies: 'Print Copies'
};