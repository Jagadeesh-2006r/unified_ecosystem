import React, { useState } from 'react';
import { Plus, Filter, Search, Calendar, User, Pin, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Notice } from '../../types';

const NoticeBoard: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Store notices in state
  const [notices, setNotices] = useState([
    {
      id: '1',
      title: 'Mid-Semester Examination Schedule',
      content: 'The mid-semester examinations will commence from February 15, 2025. Students are advised to check their exam schedules on the student portal.',
      department: 'Computer Science',
      year: 'All Years',
      author: 'Dr. Sarah Johnson',
      createdAt: '2025-01-20T10:00:00Z',
      priority: 'high' as const,
      isPinned: true,
      attachments: ['exam_schedule.pdf'],
    },
    {
      id: '2',
      title: 'Lab Equipment Maintenance Notice',
      content: 'The computer lab will be closed for maintenance on January 25, 2025. Alternative arrangements have been made in Lab 2.',
      department: 'Computer Science',
      year: '2nd Year',
      author: 'Lab Coordinator',
      createdAt: '2025-01-19T14:30:00Z',
      priority: 'medium' as const,
      isPinned: false,
      attachments: [],
    },
    {
      id: '3',
      title: 'Career Guidance Workshop',
      content: 'Join us for an interactive career guidance workshop featuring industry experts. Registration is mandatory.',
      department: 'All Departments',
      year: 'All Years',
      author: 'Placement Cell',
      createdAt: '2025-01-18T09:15:00Z',
      priority: 'medium' as const,
      isPinned: false,
      attachments: ['workshop_details.pdf'],
    },
  ]);

  // Add Notice handler
  const handleCreateNotice = (notice: Omit<Notice, 'id' | 'author' | 'createdAt'>) => {
    setNotices(prev => [
      {
        ...notice,
        id: (Date.now() + Math.random()).toString(),
        author: user?.name || 'Unknown',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setShowCreateModal(false);
  };

  const departments = ['All Departments', 'Computer Science', 'Electronics', 'Mechanical', 'Civil'];
  const years = ['All Years', '1st Year', '2nd Year', '3rd Year', '4th Year'];

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || 
                             notice.department === selectedDepartment ||
                             notice.department === 'All Departments';
    const matchesYear = selectedYear === 'all' || 
                       notice.year === selectedYear ||
                       notice.year === 'All Years';
    
    return matchesSearch && matchesDepartment && matchesYear;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const canCreateNotice = user?.role === 'admin' || user?.role === 'faculty';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notice Board</h1>
          <p className="mt-1 text-gray-600">Stay updated with important announcements</p>
        </div>
        {canCreateNotice && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Notice
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Departments</option>
            {departments.filter(dept => dept !== 'All Departments').map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Years</option>
            {years.filter(year => year !== 'All Years').map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>

          <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Notices */}
      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className={`bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 ${
              notice.isPinned ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
            }`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {notice.isPinned && (
                    <Pin className="w-5 h-5 text-blue-500 mt-1" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getPriorityColor(notice.priority)}`}>
                        {notice.priority.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-4">{notice.content}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{notice.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(notice.createdAt)}</span>
                      </div>
                      <span className="px-2 py-1 bg-gray-100 rounded-md text-xs">
                        {notice.department}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 rounded-md text-xs">
                        {notice.year}
                      </span>
                    </div>

                    {notice.attachments.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Attachments:</h4>
                        <div className="space-y-2">
                          {notice.attachments.map((attachment, index) => (
                            <button
                              key={index}
                              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm"
                            >
                              <Download className="w-4 h-4" />
                              <span>{attachment}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredNotices.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No notices found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
        </div>
      )}
      {canCreateNotice && showCreateModal && (
        <CreateNoticeModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateNotice}
          departments={departments}
          years={years}
        />
      )}
    </div>
  );
};

interface CreateNoticeModalProps {
  onClose: () => void;
  onCreate: (notice: Omit<Notice, 'id' | 'author' | 'createdAt'>) => void;
  departments: string[];
  years: string[];
}

const CreateNoticeModal: React.FC<CreateNoticeModalProps> = ({ onClose, onCreate, departments, years }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [department, setDepartment] = useState(departments[1] || '');
  const [year, setYear] = useState(years[1] || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [isPinned, setIsPinned] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    onCreate({ title, content, department, year, priority, isPinned, attachments });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Create Notice</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Content</label>
            <textarea
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              value={content}
              onChange={e => setContent(e.target.value)}
              required
            />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Department</label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                value={department}
                onChange={e => setDepartment(e.target.value)}
              >
                {departments.filter(d => d !== 'All Departments').map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Year</label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                value={year}
                onChange={e => setYear(e.target.value)}
              >
                {years.filter(y => y !== 'All Years').map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700">Priority</label>
              <select
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                value={priority}
                onChange={e => setPriority(e.target.value as 'low' | 'medium' | 'high')}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="flex-1 flex items-center mt-6">
              <input
                type="checkbox"
                checked={isPinned}
                onChange={e => setIsPinned(e.target.checked)}
                className="mr-2"
              />
              <span>Pin Notice</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoticeBoard;