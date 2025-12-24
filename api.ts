import { Enquiry, EnquiryStatus, EnquiryCategory } from '../types/enquiry';

// API Configuration
const API_BASE_URL = 'http://localhost:3001/api';

// API Client for Enquiry Management System with Multi-Schema Support
export const enquiryAPI = {
  // Health check
  healthCheck: async (): Promise<{ status: string; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Failed to connect to backend');
    }
    return response.json();
  },

  // Get enquiries from a specific schema
  getEnquiriesBySchema: async (schema: EnquiryCategory): Promise<Enquiry[]> => {
    const response = await fetch(`${API_BASE_URL}/enquiries?schema=${schema}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch enquiries from ${schema}`);
    }
    return response.json();
  },

  // Get all enquiries from all schemas
  getAllEnquiries: async (): Promise<Enquiry[]> => {
    const response = await fetch(`${API_BASE_URL}/enquiries/all`);
    if (!response.ok) {
      throw new Error('Failed to fetch all enquiries');
    }
    return response.json();
  },

  // Create new enquiry in specific schema
  createEnquiry: async (enquiry: Omit<Enquiry, 'id' | 'createdAt'>): Promise<Enquiry> => {
    const response = await fetch(`${API_BASE_URL}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enquiry),
    });

    if (!response.ok) {
      throw new Error('Failed to create enquiry');
    }

    return response.json();
  },

  // Update enquiry status in specific schema
  updateEnquiryStatus: async (id: string, status: EnquiryStatus, category: EnquiryCategory): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status, category }),
    });

    if (!response.ok) {
      throw new Error('Failed to update enquiry status');
    }
  },

  // Delete enquiry from specific schema
  deleteEnquiry: async (id: string, category: EnquiryCategory): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/enquiries/${id}?category=${category}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete enquiry');
    }
  },
};
