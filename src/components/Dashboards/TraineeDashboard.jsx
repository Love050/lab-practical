import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LogOut, BookOpen, Award, TrendingUp, Clock, 
  CheckCircle, PlayCircle, Star, Target, Zap, AlertTriangle 
} from 'lucide-react';

const TraineeDashboard = () => {
  const { user, logout } = useAuth();
  const { machines, userProgress, certificates, assignments, rulesProgress } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Get assignments for this trainee
  const myAssignments = assignments.filter(a => a.traineeId === user.id);
  const userRulesProgress = rulesProgress[user.id] || { readRules: [], rulesTestPassed: false };

  const getProgressStats = () => {
    const totalMachines = machines.length;
    const inProgress = Object.values(userProgress).filter(p => p.started && !p.trainingComplete).length;
    const completed = Object.values(userProgress).filter(p => p.trainingComplete).length;
    const certified = Object.values(userProgress).filter(p => p.testPassed).length;
    
    return { totalMachines, inProgress, completed, certified };
  };

  const stats = getProgressStats();

  const getMachineProgress = (machineId) => {
    return userProgress[machineId] || {
      started: false,
      percentComplete: 0,
      trainingComplete: false,
      testPassed: false
    };
  };

  const startTraining = (machineId) => {
    // Check if rules test is passed first
    if (!userRulesProgress.rulesTestPassed) {
      navigate(`/lab-rules/${machineId}`);
    } else {
      navigate(`/training/${machineId}`);
    }
  };

  const startTest = (machineId) => {
    navigate(`/test/${machineId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-primary-100 p-3 rounded-xl">
                <BookOpen className="text-primary-600" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trainee Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right mr-4">
                <div className="flex items-center gap-2 justify-end">
                  <Star className="text-warning-500" size={20} />
                  <span className="text-2xl font-bold text-gray-900">{user.points}</span>
                </div>
                <p className="text-sm text-gray-600">Training Points</p>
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
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Lab Rules Status */}
        {!userRulesProgress.rulesTestPassed && (
          <div className="mb-8 card bg-gradient-to-r from-danger-50 to-warning-50 border-2 border-danger-300">
            <div className="flex items-start gap-4">
              <div className="bg-danger-100 p-3 rounded-lg">
                <AlertTriangle className="text-danger-600" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Lab Safety Rules Required
                </h3>
                <p className="text-gray-700 mb-4">
                  You must read all lab safety rules and pass the safety test (85% required) before you can start any machine training.
                </p>
                <button
                  onClick={() => navigate(`/lab-rules/safety`)}
                  className="btn-danger flex items-center gap-2"
                >
                  <BookOpen size={18} />
                  Start Lab Safety Training
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Assigned Tasks */}
        {myAssignments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="text-primary-600" />
              Your Assigned Tasks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myAssignments.map(assignment => {
                const machine = machines.find(m => m.id === assignment.machineId);
                const deadline = new Date(assignment.deadline);
                const isOverdue = deadline < new Date();
                const daysLeft = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24));

                return (
                  <div key={assignment.id} className="card border-l-4 border-primary-500">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{machine?.name}</h3>
                        <p className="text-sm text-gray-600">Assigned by {assignment.trainerName}</p>
                      </div>
                      <span className="text-3xl">{machine?.thumbnail}</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-700 mb-2">{assignment.description}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock size={16} className={isOverdue ? 'text-danger-600' : 'text-warning-600'} />
                        <span className={isOverdue ? 'text-danger-600 font-semibold' : 'text-warning-600'}>
                          {isOverdue ? 'Overdue' : `${daysLeft} days left`} - Due: {deadline.toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => startTraining(machine.id)}
                      disabled={!userRulesProgress.rulesTestPassed}
                      className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {userRulesProgress.rulesTestPassed ? 'Start Task' : 'Complete Safety Rules First'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Target size={24} />
              <span className="text-3xl font-bold">{stats.totalMachines}</span>
            </div>
            <p className="text-primary-100">Available Machines</p>
          </div>

          <div className="card bg-gradient-to-br from-warning-500 to-warning-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Clock size={24} />
              <span className="text-3xl font-bold">{stats.inProgress}</span>
            </div>
            <p className="text-warning-100">In Progress</p>
          </div>

          <div className="card bg-gradient-to-br from-success-500 to-success-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle size={24} />
              <span className="text-3xl font-bold">{stats.completed}</span>
            </div>
            <p className="text-success-100">Training Completed</p>
          </div>

          <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Award size={24} />
              <span className="text-3xl font-bold">{stats.certified}</span>
            </div>
            <p className="text-secondary-100">Certified</p>
          </div>
        </div>

        {/* Continue Learning Section */}
        {stats.inProgress > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="text-warning-500" />
              Continue Learning
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {machines
                .filter(machine => {
                  const progress = getMachineProgress(machine.id);
                  return progress.started && !progress.trainingComplete;
                })
                .map(machine => {
                  const progress = getMachineProgress(machine.id);
                  return (
                    <div key={machine.id} className="card hover:shadow-xl transition-shadow">
                      <div className="text-5xl mb-3">{machine.thumbnail}</div>
                      <h3 className="font-bold text-lg mb-2">{machine.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{machine.category}</p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold text-primary-600">
                            {Math.round(progress.percentComplete)}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-500"
                            style={{ width: `${progress.percentComplete}%` }}
                          ></div>
                        </div>
                      </div>

                      <button
                        onClick={() => startTraining(machine.id)}
                        className="btn-primary w-full flex items-center justify-center gap-2"
                      >
                        <PlayCircle size={18} />
                        Continue Training
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Available Machines */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="text-primary-600" />
            Available Training Modules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map(machine => {
              const progress = getMachineProgress(machine.id);
              
              return (
                <div key={machine.id} className="card hover:shadow-xl transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-5xl">{machine.thumbnail}</div>
                    {progress.testPassed && (
                      <div className="bg-success-100 text-success-700 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Award size={14} />
                        Certified
                      </div>
                    )}
                  </div>

                  <h3 className="font-bold text-lg mb-2">{machine.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{machine.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="badge badge-primary">{machine.category}</span>
                    <span className="badge badge-warning">{machine.difficulty}</span>
                    <span className={`badge ${
                      machine.safetyLevel === 'High Risk' ? 'badge-danger' :
                      machine.safetyLevel === 'Medium Risk' ? 'badge-warning' :
                      'badge-success'
                    }`}>
                      {machine.safetyLevel}
                    </span>
                  </div>

                  <div className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                    <Clock size={16} />
                    <span>{machine.estimatedTime}</span>
                  </div>

                  {!progress.started ? (
                    <button
                      onClick={() => startTraining(machine.id)}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      <PlayCircle size={18} />
                      Start Training
                    </button>
                  ) : progress.trainingComplete && !progress.testPassed ? (
                    <button
                      onClick={() => startTest(machine.id)}
                      className="btn-success w-full flex items-center justify-center gap-2"
                    >
                      <Award size={18} />
                      Take Certification Test
                    </button>
                  ) : progress.testPassed ? (
                    <button
                      onClick={() => navigate(`/training/${machine.id}`)}
                      className="btn-secondary w-full flex items-center justify-center gap-2"
                    >
                      <BookOpen size={18} />
                      Review Training
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-semibold text-primary-600">
                          {Math.round(progress.percentComplete)}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                        <div 
                          className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                          style={{ width: `${progress.percentComplete}%` }}
                        ></div>
                      </div>
                      <button
                        onClick={() => startTraining(machine.id)}
                        className="btn-primary w-full flex items-center justify-center gap-2"
                      >
                        <PlayCircle size={18} />
                        Continue Training
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraineeDashboard;
