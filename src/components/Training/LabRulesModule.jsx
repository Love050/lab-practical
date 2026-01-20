import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  ArrowLeft, BookOpen, AlertTriangle, CheckCircle, 
  Clock, FileText, Award, XCircle 
} from 'lucide-react';

const LabRulesModule = () => {
  const { machineId } = useParams();
  const { user } = useAuth();
  const { labRules, rulesProgress, updateRulesProgress, markRulesTestPassed } = useApp();
  const navigate = useNavigate();

  const [currentRule, setCurrentRule] = useState(0);
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState({});
  const [testCompleted, setTestCompleted] = useState(false);
  const [testScore, setTestScore] = useState(0);
  const [currentTestQuestion, setCurrentTestQuestion] = useState(0);

  // Safety check - wait for labRules to load
  if (!labRules || labRules.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading lab safety rules...</p>
        </div>
      </div>
    );
  }

  const userRulesProgress = rulesProgress[user.id] || { readRules: [], rulesTestPassed: false };
  const allRulesRead = labRules.every(rule => userRulesProgress.readRules.includes(rule.id));

  const rulesTest = [
    {
      id: 'rt1',
      question: 'What must you wear before entering the lab?',
      options: [
        'Casual clothing',
        'Safety glasses, lab coat, and closed-toe shoes',
        'Only safety glasses',
        'Whatever is comfortable'
      ],
      correct: 1
    },
    {
      id: 'rt2',
      question: 'What should you do FIRST in an emergency?',
      options: [
        'Take photos',
        'Call your friends',
        'Press emergency stop and evacuate',
        'Finish your work first'
      ],
      correct: 2
    },
    {
      id: 'rt3',
      question: 'Can you operate machinery without proper training?',
      options: [
        'Yes, if you watched someone do it',
        'Yes, if it looks simple',
        'No, never',
        'Yes, if no one is watching'
      ],
      correct: 2
    },
    {
      id: 'rt4',
      question: 'What should you do if you notice a safety hazard?',
      options: [
        'Ignore it',
        'Report it immediately and stop using the machine',
        'Try to fix it yourself',
        'Tell someone later'
      ],
      correct: 1
    },
    {
      id: 'rt5',
      question: 'Are food and drinks allowed in the lab?',
      options: [
        'Yes, anytime',
        'Only during breaks',
        'No, never',
        'Only water is allowed'
      ],
      correct: 2
    },
    {
      id: 'rt6',
      question: 'Who can operate certified lab equipment?',
      options: [
        'Anyone who wants to',
        'Only certified personnel',
        'Anyone with supervision',
        'Senior students only'
      ],
      correct: 1
    },
    {
      id: 'rt7',
      question: 'Should you leave equipment unattended while operating?',
      options: [
        'Yes, if you hurry back',
        'Yes, if it\'s on auto mode',
        'No, never',
        'Only for short breaks'
      ],
      correct: 2
    }
  ];

  const handleMarkAsRead = () => {
    const rule = labRules[currentRule];
    if (!userRulesProgress.readRules.includes(rule.id)) {
      updateRulesProgress(user.id, rule.id);
    }

    if (currentRule < labRules.length - 1) {
      setCurrentRule(currentRule + 1);
    }
  };

  const handleStartTest = () => {
    setShowTest(true);
  };

  const handleTestAnswer = (questionId, answerIndex) => {
    setTestAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleSubmitTest = () => {
    let correct = 0;
    rulesTest.forEach(q => {
      if (testAnswers[q.id] === q.correct) correct++;
    });

    const score = Math.round((correct / rulesTest.length) * 100);
    setTestScore(score);
    setTestCompleted(true);
    markRulesTestPassed(user.id, score);
  };

  if (testCompleted) {
    const passed = testScore >= 85;
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full card text-center animate-scale-in">
          {passed ? (
            <>
              <div className="flex justify-center mb-6">
                <div className="bg-success-100 p-6 rounded-full">
                  <CheckCircle className="text-success-600" size={64} />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-success-600 mb-4">
                Rules Test Passed! ✓
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                You scored {testScore}% and can now proceed to machine training.
              </p>
              <button
                onClick={() => navigate(`/training/${machineId}`)}
                className="btn-success px-8 py-3 text-lg"
              >
                Continue to Machine Training
              </button>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-6">
                <div className="bg-danger-100 p-6 rounded-full">
                  <XCircle className="text-danger-600" size={64} />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-danger-600 mb-4">
                Test Not Passed
              </h1>
              <p className="text-xl text-gray-700 mb-4">
                You scored {testScore}%. You need 85% or higher to proceed.
              </p>
              <p className="text-gray-600 mb-8">
                Please review the lab rules carefully and try again.
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setCurrentRule(0);
                    setShowTest(false);
                    setTestCompleted(false);
                    setTestAnswers({});
                  }}
                  className="btn-primary"
                >
                  Review Rules Again
                </button>
                <button
                  onClick={() => navigate('/trainee')}
                  className="btn-secondary"
                >
                  Back to Dashboard
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (showTest) {
    const question = rulesTest[currentTestQuestion];

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold text-gray-900">Lab Safety Rules Test</h1>
                <p className="text-sm text-gray-600">
                  Question {currentTestQuestion + 1} of {rulesTest.length}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Passing Score</p>
                <p className="font-bold text-lg text-success-600">85%</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-success-600 transition-all duration-300"
                  style={{ width: `${((currentTestQuestion + 1) / rulesTest.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="card animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleTestAnswer(question.id, index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    testAnswers[question.id] === index
                      ? 'border-success-500 bg-success-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      testAnswers[question.id] === index
                        ? 'border-success-600 bg-success-600'
                        : 'border-gray-300'
                    }`}>
                      {testAnswers[question.id] === index && (
                        <CheckCircle className="text-white" size={16} />
                      )}
                    </div>
                    <span className="font-medium text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mt-8 pt-6 border-t">
              <button
                onClick={() => setCurrentTestQuestion(Math.max(0, currentTestQuestion - 1))}
                disabled={currentTestQuestion === 0}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>

              {currentTestQuestion === rulesTest.length - 1 ? (
                <button
                  onClick={handleSubmitTest}
                  disabled={Object.keys(testAnswers).length !== rulesTest.length}
                  className="btn-success disabled:opacity-50"
                >
                  Submit Test
                </button>
              ) : (
                <button
                  onClick={() => setCurrentTestQuestion(currentTestQuestion + 1)}
                  className="btn-primary"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              Back
            </button>
            <div className="text-right">
              <p className="text-sm text-gray-600">Rules Read</p>
              <p className="font-bold text-lg text-primary-600">
                {userRulesProgress.readRules.length} / {labRules.length}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-danger-100 p-3 rounded-lg">
              <AlertTriangle className="text-danger-600" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Laboratory Safety Rules & Regulations
              </h1>
              <p className="text-gray-600">
                You must read and understand all safety rules before proceeding to machine training.
                After reading, you'll take a test that requires 85% to pass.
              </p>
            </div>
          </div>

          {!allRulesRead && (
            <div className="bg-warning-50 border border-warning-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="text-warning-600 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-warning-900">Action Required</p>
                  <p className="text-warning-800 text-sm">
                    You cannot proceed until all rules are read and marked as understood.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="font-bold mb-4">Rules Overview</h3>
              <div className="space-y-2">
                {labRules.map((rule, index) => (
                  <button
                    key={rule.id}
                    onClick={() => setCurrentRule(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      index === currentRule
                        ? 'bg-primary-100 border-2 border-primary-500'
                        : userRulesProgress.readRules.includes(rule.id)
                        ? 'bg-success-50 border border-success-200'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {userRulesProgress.readRules.includes(rule.id) ? (
                        <CheckCircle className="text-success-600" size={18} />
                      ) : (
                        <div className={`w-5 h-5 rounded-full border-2 ${
                          index === currentRule ? 'border-primary-600' : 'border-gray-300'
                        }`}></div>
                      )}
                      <span className="text-sm font-medium">Rule {index + 1}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="card">
              <div className="mb-6">
                <span className="badge badge-danger mb-3">MANDATORY</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {labRules[currentRule].title}
                </h2>
              </div>

              <div className="prose max-w-none mb-8">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {labRules[currentRule].content}
                </p>
              </div>

              <div className="flex justify-between items-center pt-6 border-t">
                <button
                  onClick={() => setCurrentRule(Math.max(0, currentRule - 1))}
                  disabled={currentRule === 0}
                  className="btn-secondary disabled:opacity-50"
                >
                  Previous Rule
                </button>

                {!userRulesProgress.readRules.includes(labRules[currentRule].id) && (
                  <button
                    onClick={handleMarkAsRead}
                    className="btn-success flex items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Mark as Read & Understood
                  </button>
                )}

                {userRulesProgress.readRules.includes(labRules[currentRule].id) && currentRule < labRules.length - 1 && (
                  <button
                    onClick={() => setCurrentRule(currentRule + 1)}
                    className="btn-primary"
                  >
                    Next Rule
                  </button>
                )}

                {allRulesRead && currentRule === labRules.length - 1 && (
                  <button
                    onClick={handleStartTest}
                    className="btn-primary flex items-center gap-2 animate-pulse"
                  >
                    <Award size={18} />
                    Take Safety Test
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabRulesModule;
