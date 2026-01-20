import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LogOut, Wrench, Activity, AlertTriangle, 
  CheckCircle, Clock, TrendingUp, Settings 
} from 'lucide-react';

const TechnicianDashboard = () => {
  const { user, logout } = useAuth();
  const { machines } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Demo equipment status data
  const equipmentStatus = machines.map(machine => ({
    ...machine,
    status: Math.random() > 0.8 ? 'maintenance' : Math.random() > 0.5 ? 'available' : 'in-use',
    lastMaintenance: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    nextMaintenance: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    usageHours: Math.floor(Math.random() * 500) + 100
  }));

  const stats = {
    totalEquipment: machines.length,
    operational: equipmentStatus.filter(e => e.status === 'available' || e.status === 'in-use').length,
    underMaintenance: equipmentStatus.filter(e => e.status === 'maintenance').length,
    utilizationRate: 78
  };

  const getStatusBadge = (status) => {
    const badges = {
      available: 'badge badge-success',
      'in-use': 'badge badge-warning',
      maintenance: 'badge badge-danger'
    };
    return badges[status] || 'badge';
  };

  const getStatusText = (status) => {
    const texts = {
      available: 'Available',
      'in-use': 'In Use',
      maintenance: 'Maintenance'
    };
    return texts[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-warning-100 p-3 rounded-xl">
                <Wrench className="text-warning-600" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Lab Technician Portal</h1>
                <p className="text-sm text-gray-600">{user.name} • {user.department}</p>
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
              <Settings size={24} />
              <span className="text-3xl font-bold">{stats.totalEquipment}</span>
            </div>
            <p className="text-primary-100">Total Equipment</p>
          </div>

          <div className="card bg-gradient-to-br from-success-500 to-success-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle size={24} />
              <span className="text-3xl font-bold">{stats.operational}</span>
            </div>
            <p className="text-success-100">Operational</p>
          </div>

          <div className="card bg-gradient-to-br from-danger-500 to-danger-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle size={24} />
              <span className="text-3xl font-bold">{stats.underMaintenance}</span>
            </div>
            <p className="text-danger-100">Under Maintenance</p>
          </div>

          <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp size={24} />
              <span className="text-3xl font-bold">{stats.utilizationRate}%</span>
            </div>
            <p className="text-secondary-100">Utilization Rate</p>
          </div>
        </div>

        {/* Equipment Status */}
        <div className="card mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Activity className="text-primary-600" />
              Equipment Status
            </h2>
            <button className="btn-primary">Schedule Maintenance</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Equipment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Usage Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Maintenance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Next Maintenance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {equipmentStatus.map(equipment => (
                  <tr key={equipment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{equipment.thumbnail}</span>
                        <div>
                          <div className="font-medium text-gray-900">{equipment.name}</div>
                          <div className="text-sm text-gray-500">{equipment.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={getStatusBadge(equipment.status)}>
                        {getStatusText(equipment.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900">{equipment.usageHours}h</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-600">{equipment.lastMaintenance}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-600">{equipment.nextMaintenance}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-primary-600 hover:text-primary-800 font-medium mr-4">
                        Details
                      </button>
                      <button className="text-warning-600 hover:text-warning-800 font-medium">
                        Maintain
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Maintenance Schedule */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Clock className="text-warning-600" />
            Upcoming Maintenance
          </h2>
          <div className="space-y-4">
            {equipmentStatus.slice(0, 3).map((equipment, index) => (
              <div key={equipment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{equipment.thumbnail}</span>
                  <div>
                    <p className="font-medium text-gray-900">{equipment.name}</p>
                    <p className="text-sm text-gray-600">Next maintenance: {equipment.nextMaintenance}</p>
                  </div>
                </div>
                <button className="btn-secondary text-sm">Schedule</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicianDashboard;
