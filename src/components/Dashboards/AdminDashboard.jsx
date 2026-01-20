import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LogOut, Shield, Users, Award, BarChart3, 
  Settings, FileText, TrendingUp, UserCheck 
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { machines, certificates, testResults } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Demo statistics
  const stats = {
    totalUsers: 156,
    activeCertifications: 89,
    completionRate: 76,
    avgTestScore: 84
  };

  const recentCertifications = [
    { id: 1, user: 'John Doe', machine: 'CNC Milling', date: '2026-01-10', score: 92 },
    { id: 2, user: 'Jane Smith', machine: 'Laser Cutter', date: '2026-01-10', score: 88 },
    { id: 3, user: 'Mike Johnson', machine: '3D Printer', date: '2026-01-09', score: 95 },
    { id: 4, user: 'Sarah Williams', machine: 'Spectrophotometer', date: '2026-01-09', score: 91 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-secondary-100 p-3 rounded-xl">
                <Shield className="text-secondary-600" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
                <p className="text-sm text-gray-600">{user.name} • System Administrator</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Users size={24} />
              <span className="text-3xl font-bold">{stats.totalUsers}</span>
            </div>
            <p className="text-primary-100">Total Users</p>
          </div>

          <div className="card bg-gradient-to-br from-success-500 to-success-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Award size={24} />
              <span className="text-3xl font-bold">{stats.activeCertifications}</span>
            </div>
            <p className="text-success-100">Active Certifications</p>
          </div>

          <div className="card bg-gradient-to-br from-warning-500 to-warning-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp size={24} />
              <span className="text-3xl font-bold">{stats.completionRate}%</span>
            </div>
            <p className="text-warning-100">Completion Rate</p>
          </div>

          <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 size={24} />
              <span className="text-3xl font-bold">{stats.avgTestScore}%</span>
            </div>
            <p className="text-secondary-100">Avg Test Score</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2 border-b border-gray-200">
          {['overview', 'users', 'machines', 'reports', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'overview' && (
          <>
            {/* Recent Certifications */}
            <div className="card mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Award className="text-success-600" />
                  Recent Certifications
                </h2>
                <button className="text-primary-600 hover:text-primary-800 font-medium">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Machine
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentCertifications.map(cert => (
                      <tr key={cert.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{cert.user}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{cert.machine}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-600">{cert.date}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="badge badge-success">{cert.score}%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="text-primary-600 hover:text-primary-800 font-medium mr-4">
                            View Certificate
                          </button>
                          <button className="text-secondary-600 hover:text-secondary-800 font-medium">
                            Download
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button className="card hover:shadow-xl transition-shadow text-left p-6">
                <Users className="text-primary-600 mb-3" size={32} />
                <h3 className="font-bold text-lg mb-2">Manage Users</h3>
                <p className="text-gray-600">Add, edit, or remove user accounts</p>
              </button>

              <button className="card hover:shadow-xl transition-shadow text-left p-6">
                <Settings className="text-warning-600 mb-3" size={32} />
                <h3 className="font-bold text-lg mb-2">System Settings</h3>
                <p className="text-gray-600">Configure platform settings</p>
              </button>

              <button className="card hover:shadow-xl transition-shadow text-left p-6">
                <FileText className="text-success-600 mb-3" size={32} />
                <h3 className="font-bold text-lg mb-2">Generate Reports</h3>
                <p className="text-gray-600">Export training and certification data</p>
              </button>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">User Management</h2>
            <div className="flex justify-between mb-4">
              <input
                type="search"
                placeholder="Search users..."
                className="input-field max-w-md"
              />
              <button className="btn-primary flex items-center gap-2">
                <UserCheck size={18} />
                Add New User
              </button>
            </div>
            <p className="text-gray-600">User management interface coming soon...</p>
          </div>
        )}

        {activeTab === 'machines' && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Machine Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {machines.map(machine => (
                <div key={machine.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-3">{machine.thumbnail}</div>
                  <h3 className="font-bold mb-2">{machine.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{machine.category}</p>
                  <div className="flex gap-2">
                    <button className="btn-secondary text-sm flex-1">Edit</button>
                    <button className="btn-danger text-sm flex-1">Disable</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="text-primary-600" />
              Reports & Analytics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
                <FileText className="text-primary-600 mb-3" size={32} />
                <h3 className="font-bold mb-2">Training Report</h3>
                <p className="text-sm text-gray-600">Export all training activities</p>
              </button>
              <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-success-500 hover:bg-success-50 transition-colors">
                <Award className="text-success-600 mb-3" size={32} />
                <h3 className="font-bold mb-2">Certification Report</h3>
                <p className="text-sm text-gray-600">Export certification data</p>
              </button>
              <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-warning-500 hover:bg-warning-50 transition-colors">
                <Users className="text-warning-600 mb-3" size={32} />
                <h3 className="font-bold mb-2">User Analytics</h3>
                <p className="text-sm text-gray-600">User progress and engagement</p>
              </button>
              <button className="p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-colors">
                <TrendingUp className="text-secondary-600 mb-3" size={32} />
                <h3 className="font-bold mb-2">Performance Metrics</h3>
                <p className="text-sm text-gray-600">System-wide performance data</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Settings className="text-gray-600" />
              System Settings
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">General Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span>Platform Name</span>
                    <button className="text-primary-600 text-sm font-medium">Edit</button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span>Email Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Security Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span>Two-Factor Authentication</span>
                    <button className="text-primary-600 text-sm font-medium">Configure</button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span>Session Timeout</span>
                    <button className="text-primary-600 text-sm font-medium">Edit</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
