import { useState, useEffect } from "react";
import { RefreshCw, Menu, Database, AlertCircle } from "lucide-react";
import { EnquiryForm } from "./components/EnquiryForm";
import { EnquiryStats } from "./components/EnquiryStats";
import { CategoryCard } from "./components/CategoryCard";
import { CategoryModal } from "./components/CategoryModal";
import { Login } from "./components/Login";
import { Sidebar } from "./components/Sidebar";
import { Enquiry, EnquiryStatus, EnquiryCategory } from "./types/enquiry";
import { enquiryAPI } from "./utils/api";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<{
    category: EnquiryCategory;
    label: string;
  } | null>(null);
  const [selectedCategoryForForm, setSelectedCategoryForForm] =
    useState<EnquiryCategory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiConnected, setApiConnected] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check API when logged in
  useEffect(() => {
    if (isAuthenticated) {
      checkAPIConnection();
    }
  }, [isAuthenticated]);

  const checkAPIConnection = async () => {
    try {
      await enquiryAPI.healthCheck();
      setApiConnected(true);
      await loadEnquiries();
    } catch {
      setApiConnected(false);
      setError(
        "Cannot connect to backend API. Please ensure server is running on http://localhost:3001"
      );
      setLoading(false);
    }
  };

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await enquiryAPI.getAllEnquiries();
      setEnquiries(data);
    } catch (err) {
      setError("Failed to load enquiries from database");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSidebarOpen(false);
    setEnquiries([]);
  };

  // ✅ FIXED: id is NUMBER
  const handleAddEnquiry = async (
    enquiry: Omit<Enquiry, "id" | "created_at">
  ) => {
    try {
      const newEnquiry = await enquiryAPI.createEnquiry(enquiry);
      setEnquiries([newEnquiry, ...enquiries]);
      setShowForm(false);
      setSelectedCategoryForForm(null);
      setError(null);
    } catch (err) {
      setError("Failed to create enquiry");
      console.error(err);
    }
  };

  // ✅ FIXED: id is NUMBER
  const handleUpdateStatus = async (
    id: number,
    status: EnquiryStatus
  ) => {
    try {
      const enquiry = enquiries.find((e) => e.id === id);
      if (!enquiry) {
        setError("Enquiry not found");
        return;
      }

      await enquiryAPI.updateEnquiryStatus(
        id,
        status,
        enquiry.category
      );

      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === id ? { ...e, status } : e
        )
      );
      setError(null);
    } catch (err) {
      setError("Failed to update enquiry status");
      console.error(err);
    }
  };

  // ✅ FIXED: id is NUMBER
  const handleDeleteEnquiry = async (id: number) => {
    try {
      const enquiry = enquiries.find((e) => e.id === id);
      if (!enquiry) {
        setError("Enquiry not found");
        return;
      }

      await enquiryAPI.deleteEnquiry(id, enquiry.category);
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setError(null);
    } catch (err) {
      setError("Failed to delete enquiry");
      console.error(err);
    }
  };

  const handleRefresh = async () => {
    await loadEnquiries();
  };

  const handleOpenCategoryModal = (
    category: EnquiryCategory,
    label: string
  ) => {
    setSelectedCategory({ category, label });
  };

  const handleCloseCategoryModal = () => {
    setSelectedCategory(null);
  };

  const handleAddEnquiryForCategory = (category: EnquiryCategory) => {
    setSelectedCategoryForForm(category);
    setShowForm(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-200 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1>Enquiry Management</h1>
              <div className="flex items-center gap-2 mt-2">
                <Database className="w-4 h-4" />
                <span className="text-sm">
                  {apiConnected ? (
                    <span className="text-green-600">
                      Connected to MySQL
                    </span>
                  ) : (
                    <span className="text-red-600">
                      Database Offline
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={!apiConnected}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border rounded flex gap-3">
            <AlertCircle className="text-red-600" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {loading && (
          <div className="text-center py-10">
            <RefreshCw className="animate-spin mx-auto mb-2" />
            Loading enquiries...
          </div>
        )}

        {!loading && apiConnected && (
          <>
            <EnquiryStats enquiries={enquiries} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                ["ttworld", "TT World"],
                ["talenttechmanufacturing", "Talent Tech Manufacturing"],
                ["tt_event", "TT Event"],
                ["thamizhan_matrimony", "Thamizhan Matrimony"],
                ["tt_recruiters", "TT Recruiters"],
                ["bookings", "Bookings"],
                ["e_savai", "E-Savai"],
                ["print_copies", "Print Copies"]
              ].map(([key, label]) => (
                <CategoryCard
                  key={key}
                  category={key as EnquiryCategory}
                  label={label}
                  enquiries={enquiries}
                  onClick={() =>
                    handleOpenCategoryModal(
                      key as EnquiryCategory,
                      label
                    )
                  }
                  onAddEnquiry={() =>
                    handleAddEnquiryForCategory(
                      key as EnquiryCategory
                    )
                  }
                />
              ))}
            </div>

            {showForm && (
              <EnquiryForm
                onSubmit={handleAddEnquiry}
                onCancel={() => {
                  setShowForm(false);
                  setSelectedCategoryForForm(null);
                }}
                defaultCategory={
                  selectedCategoryForForm || undefined
                }
              />
            )}
          </>
        )}
      </div>

      {selectedCategory && (
        <CategoryModal
          category={selectedCategory.category}
          label={selectedCategory.label}
          enquiries={enquiries}
          onClose={handleCloseCategoryModal}
          onUpdateStatus={handleUpdateStatus}
          onDelete={handleDeleteEnquiry}
        />
      )}
    </div>
  );
}
