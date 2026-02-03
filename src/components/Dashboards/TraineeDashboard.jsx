import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LogOut, 
  Settings, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Clock,
  AlertCircle,
  Shield
} from 'lucide-react';

const TraineeDashboard = () => {
  const { user, logout } = useAuth();
  const { getLabsForProfile, userProgress, certificates, rulesProgress } = useApp();
  const navigate = useNavigate();
  const [userLabs, setUserLabs] = useState([]);

  useEffect(() => {
    // Redirect to profile setup if profile is incomplete
    if (!user?.profileComplete) {
      navigate('/profile-setup');
      return;
    }

    // Load labs for user's profile
    const labs = getLabsForProfile(user.course, user.branch, user.year);
    setUserLabs(labs);
  }, [user, getLabsForProfile, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleStartLab = (labId) => {
    // Check if safety rules test is passed
    const userRulesProgress = rulesProgress[user.id];
    
    if (!userRulesProgress?.rulesTestPassed) {
      // Navigate to lab rules
      navigate(`/lab-rules/${labId}`);
    } else {
      // Navigate directly to training
      navigate(`/training/${labId}`);
    }
  };

  const getLabProgress = (labId) => {
    return userProgress[labId] || {
      started: false,
      sectionsCompleted: [],
      percentComplete: 0,
      trainingComplete: false,
      testPassed: false
    };
  };

  const getLabStatus = (labId) => {
    const progress = getLabProgress(labId);
    
    if (progress.testPassed) {
      return { text: 'Certified', color: 'success', icon: Award };
    }
    if (progress.trainingComplete) {
      return { text: 'Ready for Test', color: 'warning', icon: CheckCircle2 };
    }
    if (progress.started) {
      return { text: 'In Progress', color: 'primary', icon: Clock };
    }
    return { text: 'Not Started', color: 'gray', icon: BookOpen };
  };

  // Calculate statistics
  const totalLabs = userLabs.length;
  const completedLabs = userLabs.filter(lab => getLabProgress(lab.id).testPassed).length;
  const inProgressLabs = userLabs.filter(lab => {
    const progress = getLabProgress(lab.id);
    return progress.started && !progress.testPassed;
  }).length;
  const userCertificates = certificates.filter(cert => cert.userId === user.id);

  // Check safety rules status
  const userRulesProgress = rulesProgress[user.id];
  const safetyRulesPassed = userRulesProgress?.rulesTestPassed || false;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Lab Training Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome back, <span className="font-semibold">{user?.name}</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/profile-setup')}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-danger-500 text-white rounded-lg hover:bg-danger-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Info Card */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex flex-wrap justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold mb-2">Your Profile</h2>
              <div className="space-y-1 text-primary-50">
                <p><span className="font-medium">Course:</span> {user?.course}</p>
                {user?.branch && user?.branch !== 'N/A' && (
                  <p><span className="font-medium">Branch:</span> {user?.branch}</p>
                )}
                <p><span className="font-medium">Year:</span> {user?.year}</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="text-center">
                <div className="text-4xl font-bold">{user?.points || 0}</div>
                <div className="text-sm text-primary-100">Total Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Rules Alert */}
        {!safetyRulesPassed && (
          <div className="bg-warning-50 border-l-4 border-warning-500 p-4 mb-6 rounded-lg animate-pulse">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-warning-600" />
              <div>
                <h3 className="font-semibold text-warning-800">
                  Complete Lab Safety Training
                </h3>
                <p className="text-sm text-warning-700 mt-1">
                  You must pass the lab safety rules test (85% minimum) before accessing any lab training.
                  Start any lab below to begin your safety training.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-primary-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Total Labs</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{totalLabs}</p>
              </div>
              <BookOpen className="w-10 h-10 text-primary-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-warning-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">In Progress</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{inProgressLabs}</p>
              </div>
              <Clock className="w-10 h-10 text-warning-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-success-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Completed</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{completedLabs}</p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-success-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-secondary-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Certificates</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{userCertificates.length}</p>
              </div>
              <Award className="w-10 h-10 text-secondary-500" />
            </div>
          </div>
        </div>

        {/* Labs Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Your Labs for Year {user?.year}
            </h2>
            <div className="text-sm text-gray-600">
              {completedLabs} of {totalLabs} completed
            </div>
          </div>

          {userLabs.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No Labs Available
              </h3>
              <p className="text-gray-600">
                No labs are assigned for your current profile. Please check your course details.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userLabs.map((lab) => {
                const progress = getLabProgress(lab.id);
                const status = getLabStatus(lab.id);
                const StatusIcon = status.icon;

                return (
                  <div
                    key={lab.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-200 overflow-hidden group"
                  >
                    {/* Lab Header */}
                    <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-6 text-white">
                      <div className="text-5xl mb-3">{lab.thumbnail}</div>
                      <h3 className="text-lg font-bold mb-2 line-clamp-2">
                        {lab.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-primary-100">
                        <Clock className="w-4 h-4" />
                        {lab.estimatedTime}
                      </div>
                    </div>

                    {/* Lab Body */}
                    <div className="p-6">
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {lab.description}
                      </p>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-semibold text-gray-800">{lab.category}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Difficulty:</span>
                          <span className={`font-semibold ${
                            lab.difficulty === 'Expert' ? 'text-danger-600' :
                            lab.difficulty === 'Advanced' ? 'text-warning-600' :
                            lab.difficulty === 'Intermediate' ? 'text-primary-600' :
                            'text-success-600'
                          }`}>
                            {lab.difficulty}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Safety Level:</span>
                          <span className={`font-semibold ${
                            lab.safetyLevel === 'High Risk' ? 'text-danger-600' :
                            lab.safetyLevel === 'Medium Risk' ? 'text-warning-600' :
                            'text-success-600'
                          }`}>
                            {lab.safetyLevel}
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      {progress.started && (
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-semibold text-gray-800">
                              {Math.round(progress.percentComplete)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all"
                              style={{ width: `${progress.percentComplete}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Status Badge */}
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-4 bg-${status.color}-50 border border-${status.color}-200`}>
                        <StatusIcon className={`w-4 h-4 text-${status.color}-600`} />
                        <span className={`text-sm font-semibold text-${status.color}-700`}>
                          {status.text}
                        </span>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => handleStartLab(lab.id)}
                        className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-secondary-700 transform group-hover:scale-[1.02] transition-all"
                      >
                        {progress.testPassed ? 'View Certificate' :
                         progress.trainingComplete ? 'Take Test' :
                         progress.started ? 'Continue Training' :
                         'Start Training'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TraineeDashboard;
