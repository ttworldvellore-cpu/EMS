import { useState } from "react";
import { Enquiry, EnquiryCategory } from "../types/enquiry";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CategoryBoxProps {
  enquiries: Enquiry[];
  selectedCategory: EnquiryCategory | "all";
  onSelectCategory: (category: EnquiryCategory | "all") => void;
}

const categoryLabels: Record<EnquiryCategory, string> = {
  ttworld: "TT World",
  "thamizhan-matrimony": "Thamizhan Matrimony",
  "talent-tech-manufacturing": "Talent Tech Manufacturing",
  "tt-event": "TT Event",
};

const statusColors = {
  new: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  resolved: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
};

const statusLabels = {
  new: "New",
  "in-progress": "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

export function CategoryBox({
  enquiries,
  selectedCategory,
  onSelectCategory,
}: CategoryBoxProps) {
  const categories: EnquiryCategory[] = [
    "ttworld",
    "thamizhan-matrimony",
    "talent-tech-manufacturing",
    "tt-event",
  ];
  const [expandedCategory, setExpandedCategory] =
    useState<EnquiryCategory | null>(null);

  const getCategoryEnquiries = (category: EnquiryCategory) => {
    return enquiries.filter((e) => e.category === category);
  };

  const getCategoryCount = (category: EnquiryCategory) => {
    return getCategoryEnquiries(category).length;
  };

  const handleCategoryClick = (category: EnquiryCategory) => {
    if (expandedCategory === category) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(category);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div>
      <div className="space-y-2">
        {categories.map((category) => {
          const categoryEnquiries =
            getCategoryEnquiries(category);
          const isExpanded = expandedCategory === category;

          return (
            <div
              key={category}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => handleCategoryClick(category)}
                className={`w-full p-3 text-left transition-all flex items-center justify-between ${
                  isExpanded ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  )}
                  <span
                    className={
                      isExpanded
                        ? "text-blue-900"
                        : "text-gray-900"
                    }
                  >
                    {categoryLabels[category]}
                  </span>
                </div>
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    isExpanded
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {getCategoryCount(category)}
                </span>
              </button>

              {isExpanded && categoryEnquiries.length > 0 && (
                <div className="border-t border-gray-200 bg-white">
                  <div className="max-h-96 overflow-y-auto">
                    {categoryEnquiries.map((enquiry) => (
                      <div
                        key={enquiry.id}
                        className="p-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 cursor-pointer"
                        onClick={() =>
                          onSelectCategory(category)
                        }
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-gray-900">
                            {enquiry.name}
                          </p>
                          <span
                            className={`px-2 py-1 rounded text-xs whitespace-nowrap ${statusColors[enquiry.status]}`}
                          >
                            {statusLabels[enquiry.status]}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-1">
                          {enquiry.subject}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {formatDate(enquiry.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {isExpanded && categoryEnquiries.length === 0 && (
                <div className="p-3 border-t border-gray-200 text-center">
                  <p className="text-gray-500 text-sm">
                    No enquiries yet
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}