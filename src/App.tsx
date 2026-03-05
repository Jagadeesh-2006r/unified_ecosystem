import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/Auth/LoginForm';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import NoticeBoard from './components/Modules/NoticeBoard';
import ComplaintSystem from './components/Modules/ComplaintSystem';
import LostAndFound from './components/Modules/LostAndFound';
import StudyResourceHub from './components/Modules/StudyResourceHub';
import CanteenOrdering from './components/Modules/CanteenOrdering';
import { MessageCircle } from 'lucide-react';

function AppContent() {
  const { isAuthenticated, user } = useAuth();
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return <StudentDashboard />;
      case 'notices':
        return <NoticeBoard />;
      case 'complaints':
        return <ComplaintSystem />;
      case 'lost-found':
        return <LostAndFound />;
      case 'study-resources':
        return <StudyResourceHub />;
      case 'canteen':
        return <CanteenOrdering />;
      case 'room-booking':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏛️</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Room Booking</h3>
            <p className="text-gray-600">Book seminar halls and labs with approval workflow.</p>
          </div>
        );
      case 'bus-tracker':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚌</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Bus Tracker</h3>
            <p className="text-gray-600">Live tracking of college buses with routes and delays.</p>
          </div>
        );
      case 'events':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎉</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Events & Clubs</h3>
            <p className="text-gray-600">Discover events, RSVP, and download certificates.</p>
          </div>
        );
      case 'hostel':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏠</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Hostel Services</h3>
            <p className="text-gray-600">Room changes, mess registration, and complaints.</p>
          </div>
        );
      case 'lab-tools':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Lab Tool Lending</h3>
            <p className="text-gray-600">Borrow and return lab tools with usage logs.</p>
          </div>
        );
      case 'placements':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Placement Tracker</h3>
            <p className="text-gray-600">Browse jobs, apply, and track applications.</p>
          </div>
        );
      case 'admin-dashboard':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Admin Analytics</h3>
            <p className="text-gray-600">View analytics and system insights.</p>
          </div>
        );
      case 'user-management':
        return (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-600">Manage users, roles, and permissions.</p>
          </div>
        );
      default:
        return <StudentDashboard />;
    }
  };

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 lg:relative lg:z-auto transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 transition-transform duration-300 ease-in-out lg:transition-none`}>
        <Sidebar 
          currentModule={currentModule} 
          onModuleChange={(module) => {
            setCurrentModule(module);
            setSidebarOpen(false);
          }} 
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMobileMenuToggle={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {renderModule()}
          </div>
        </main>
      </div>

      {/* AI Assistant Button */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-200 z-50">
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;