import { Database, Server, User, Key, HardDrive, LogOut } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function Sidebar({ isOpen, onClose, onLogout }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-white shadow-xl z-50 w-80 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600">
            <div className="flex items-center gap-3 text-white">
              <Database className="w-8 h-8" />
              <div>
                <h2 className="text-white">Database Info</h2>
                <p className="text-xs text-blue-100">MySQL Connection</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {/* Connection Status */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-800">Connected</span>
                </div>
                <p className="text-xs text-green-700">Database is active and responding</p>
              </div>

              {/* Server Details */}
              <div>
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  Server Details
                </h3>
                <div className="space-y-3 bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <HardDrive className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Host</p>
                      <p className="text-sm text-gray-900 break-all">localhost</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Server className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Port</p>
                      <p className="text-sm text-gray-900">3306</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Database className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Database</p>
                      <p className="text-sm text-gray-900">enquiry_management</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Authentication */}
              <div>
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Authentication
                </h3>
                <div className="space-y-3 bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Username</p>
                      <p className="text-sm text-gray-900">root</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Key className="w-4 h-4 text-gray-500 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Password</p>
                      <p className="text-sm text-gray-900">••••••••••••••</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Database Schema */}
              <div>
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Databases (8 Schemas)
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">ttworld</span>
                      <span className="text-xs text-gray-500">TT World</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">thamizhan_matrimony</span>
                      <span className="text-xs text-gray-500">Matrimony</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">talenttechmanufacturing</span>
                      <span className="text-xs text-gray-500">Manufacturing</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">tt_event</span>
                      <span className="text-xs text-gray-500">Events</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">tt_recruiters</span>
                      <span className="text-xs text-gray-500">Recruiters</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">bookings</span>
                      <span className="text-xs text-gray-500">Bookings</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">e_savai</span>
                      <span className="text-xs text-gray-500">E-Savai</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                      <span className="text-sm text-gray-900">print_copies</span>
                      <span className="text-xs text-gray-500">Print Copies</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* API Info */}
              <div>
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  API Endpoint
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 mb-1">Backend Server</p>
                  <p className="text-sm text-gray-900 break-all">http://localhost:3001/api</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}