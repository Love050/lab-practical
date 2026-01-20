import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LogOut, Users, Award, BookOpen, TrendingUp, 
  UserPlus, CheckCircle, Clock, AlertCircle 
} from 'lucide-react';

const TrainerDashboard = () => {
  const { user, logout } = useAuth();
  const { machines, addAssignment, users, addUser } = useApp();
  const navigate = useNavigate();
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [selectedMachine, setSelectedMachine] = useState('');
  const [deadline, setDeadline] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const trainees = users.filter(u => u.role === 'trainee');

  const handleAssignTask = () => {
    if (selectedTrainee && selectedMachine && deadline) {
      addAssignment({
        traineeId: selectedTrainee,
        machineId: selectedMachine,
        trainerName: user.name,
        trainerId: user.id,
        deadline: deadline,
        description: taskDescription || 'Complete training for this machine',
      });
      setShowAssignModal(false);
      setSelectedTrainee(null);
      setSelectedMachine('');
      setDeadline('');
      setTaskDescription('');
      alert('Task assigned successfully!');
    }
  };

  const handleCreateTrainee = () => {
    if (newUser.name && newUser.email && newUser.password) {
      addUser({
        ...newUser,
        role: 'trainee',
        points: 0,
        certificates: [],
        createdBy: user.name
      });
      setShowCreateUserModal(false);
      setNewUser({ name: '', email: '', password: '' });
      alert('Trainee account created successfully!');
    }
  };

  const stats = {
    totalTrainees: trainees.length,
    activeTraining: 0,
    certifiedThisMonth: 12,
    avgProgress: trainees.length > 0 ? 75 : 0
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Assignment Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 animate-scale-in">
            <h2 className="text-2xl font-bold mb-6">Assign Training Task</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Trainee
                </label>
                <select
                  value={selectedTrainee || ''}
                  onChange={(e) => setSelectedTrainee(e.target.value)}
                  className="input-field"
                >
                  <option value="">Choose trainee...</option>
                  {trainees.map(trainee => (
                    <option key={trainee.id} value={trainee.id}>
                      {trainee.name} ({trainee.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Machine/Course
                </label>
                <select
                  value={selectedMachine}
                  onChange={(e) => setSelectedMachine(e.target.value)}
                  className="input-field"
                >
                  <option value="">Choose machine...</option>
                  {machines.map(machine => (
                    <option key={machine.id} value={machine.id}>
                      {machine.thumbnail} {machine.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deadline
                </label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Description
                </label>
                <textarea
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  className="input-field"
                  rows="3"
                  placeholder="Describe the task and learning objectives..."
                ></textarea>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowAssignModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignTask}
                disabled={!selectedTrainee || !selectedMachine || !deadline}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                Assign Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Trainee Modal */}
      {showCreateUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 animate-scale-in">
            <h2 className="text-2xl font-bold mb-6">Create Trainee Account</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="input-field"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="input-field"
                  placeholder="john@lab.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowCreateUserModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTrainee}
                disabled={!newUser.name || !newUser.email || !newUser.password}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-success-100 p-3 rounded-xl">
                <Users className="text-success-600" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trainer Portal</h1>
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
              <Users size={24} />
              <span className="text-3xl font-bold">{stats.totalTrainees}</span>
            </div>
            <p className="text-primary-100">Total Trainees</p>
          </div>

          <div className="card bg-gradient-to-br from-warning-500 to-warning-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Clock size={24} />
              <span className="text-3xl font-bold">{stats.activeTraining}</span>
            </div>
            <p className="text-warning-100">Active Training</p>
          </div>

          <div className="card bg-gradient-to-br from-success-500 to-success-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Award size={24} />
              <span className="text-3xl font-bold">{stats.certifiedThisMonth}</span>
            </div>
            <p className="text-success-100">Certified This Month</p>
          </div>

          <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp size={24} />
              <span className="text-3xl font-bold">{stats.avgProgress}%</span>
            </div>
            <p className="text-secondary-100">Avg. Progress</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mb-8 flex gap-4">
          <button
            onClick={() => setShowCreateUserModal(true)}
            className="btn-success flex items-center gap-2"
          >
            <UserPlus size={18} />
            Create Trainee Account
          </button>
          <button
            onClick={() => setShowAssignModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <BookOpen size={18} />
            Assign Training Task
          </button>
        </div>

        {/* Trainees Table */}
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Trainee Overview</h2>
            <input
              type="search"
              placeholder="Search trainees..."
              className="input-field max-w-xs"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trainee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Certified
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    In Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {trainees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      No trainees yet. Create trainee accounts to get started.
                    </td>
                  </tr>
                ) : (
                  trainees.map(trainee => (
                    <tr key={trainee.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900">{trainee.name}</div>
                          <div className="text-sm text-gray-500">{trainee.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="badge badge-primary">View Progress</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="badge badge-success">{trainee.certificates?.length || 0} Certified</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-600">-</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => {
                            setSelectedTrainee(trainee.id);
                            setShowAssignModal(true);
                          }}
                          className="text-success-600 hover:text-success-800 font-medium"
                        >
                          Assign Task
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-success-50 rounded-lg">
              <CheckCircle className="text-success-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-gray-900">Jane Smith completed CNC Training</p>
                <p className="text-sm text-gray-600">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-warning-50 rounded-lg">
              <Clock className="text-warning-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-gray-900">Mike Johnson started Laser Cutting Module</p>
                <p className="text-sm text-gray-600">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-danger-50 rounded-lg">
              <AlertCircle className="text-danger-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-gray-900">John Doe failed Safety Test (Attempt 1)</p>
                <p className="text-sm text-gray-600">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;
