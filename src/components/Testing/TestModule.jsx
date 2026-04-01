import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  ArrowLeft, CheckCircle, XCircle, Award, 
  AlertCircle, Clock, Trophy, Target, Zap 
} from 'lucide-react';

const TestModule = () => {
  const { machineId } = useParams();
  const { user, updateUser } = useAuth();
  const { machines, userProgress, addTestResult, addCertificate } = useApp();
  const navigate = useNavigate();
  
  const [testStarted, setTestStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes
  const [testCompleted, setTestCompleted] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const machine = machines.find(m => m.id === machineId);
  const trainingProgress = userProgress[machineId];

  // Generate test questions dynamically
  const generateQuestions = () => {
    if (!machine) {
      return [];
    }

    if (machine.id === 'bpharm-biotech') {
      return [
        {
          id: 'q1',
          type: 'knowledge',
          question: 'In a compound microscope, total magnification is calculated as:',
          imagePath: '/instrument-images/image1.jpeg',
          options: [
            'Objective magnification x eyepiece magnification',
            'Objective magnification + eyepiece magnification',
            'Eyepiece magnification divided by objective magnification',
            'Condenser magnification x stage magnification'
          ],
          correctAnswer: 0
        },
        {
          id: 'q2',
          type: 'knowledge',
          question: 'Which objective lens is commonly used for oil immersion in a compound microscope?',
          options: ['10x', '40x', '100x', '4x'],
          correctAnswer: 2
        },
        {
          id: 'q3',
          type: 'knowledge',
          question: 'A pH meter determines pH primarily by measuring:',
          imagePath: '/instrument-images/image12.jpeg',
          options: [
            'Color intensity of the sample',
            'Potential difference between glass and reference electrodes',
            'Sample turbidity',
            'Solution weight'
          ],
          correctAnswer: 1
        },
        {
          id: 'q4',
          type: 'procedure',
          question: 'Which calibration buffers are typically used for pH meter calibration?',
          options: [
            'pH 2.0, 6.5, 12.0',
            'pH 4.0, 7.0, 10.0',
            'pH 1.0, 7.0, 14.0',
            'Only pH 7.0'
          ],
          correctAnswer: 1
        },
        {
          id: 'q5',
          type: 'knowledge',
          question: 'Analytical balances commonly achieve which precision range?',
          options: [
            '1 g to 10 g',
            '0.1 mg to 0.01 mg',
            '10 mg to 50 mg only',
            '0.5 g to 1 g'
          ],
          correctAnswer: 1
        },
        {
          id: 'q6',
          type: 'safety',
          question: 'Why is a draft shield critical in analytical weighing?',
          imagePath: '/instrument-images/image20.jpeg',
          options: [
            'It makes the display brighter',
            'It protects from air currents that cause reading fluctuation',
            'It sterilizes the sample',
            'It cools the sample rapidly'
          ],
          correctAnswer: 1
        },
        {
          id: 'q7',
          type: 'knowledge',
          question: 'Probe sonicators usually operate in which frequency range?',
          options: ['1-5 kHz', '20-40 kHz', '100-300 kHz', '1-2 MHz'],
          correctAnswer: 1
        },
        {
          id: 'q8',
          type: 'knowledge',
          question: 'The main mechanism for disruption during probe sonication is:',
          imagePath: '/instrument-images/image24.jpeg',
          options: [
            'Sedimentation',
            'Cavitation bubble formation and collapse',
            'Magnetic stirring',
            'UV oxidation'
          ],
          correctAnswer: 1
        },
        {
          id: 'q9',
          type: 'safety',
          question: 'During probe sonication, cooling (ice bath or jacket) is needed to:',
          options: [
            'Increase pH',
            'Prevent thermal degradation due to heat generation',
            'Increase sample volume',
            'Calibrate the transducer'
          ],
          correctAnswer: 1
        },
        {
          id: 'q10',
          type: 'knowledge',
          question: 'A heating mantle is preferred over open flame because it provides:',
          options: [
            'Direct flame contact for fast heating',
            'Uniform, controlled, flame-free heating',
            'Cooling and heating at the same time',
            'Automatic sterilization'
          ],
          correctAnswer: 1
        },
        {
          id: 'q11',
          type: 'knowledge',
          question: 'Typical autoclave sterilization conditions are closest to:',
          options: [
            '80 C, atmospheric pressure, 2 minutes',
            '100 C, 5 psi, 5 minutes',
            '121-134 C, 15-20 psi, 10-60 minutes',
            '200 C, dry heat, 1 minute'
          ],
          correctAnswer: 2
        },
        {
          id: 'q12',
          type: 'safety',
          question: 'Before opening an autoclave after a cycle, you must ensure:',
          options: [
            'The door is hot',
            'Pressure has returned to safe level',
            'The timer display is off',
            'The chamber light is on'
          ],
          correctAnswer: 1
        },
        {
          id: 'q13',
          type: 'procedure',
          question: 'Which is the correct microscope focusing sequence for a new slide?',
          imagePath: '/instrument-images/image26.png',
          options: [
            'Fine focus first, then coarse focus',
            'Start with low power and coarse focus, then fine focus',
            'Use oil immersion objective immediately',
            'Adjust eyepiece only, no stage movement'
          ],
          correctAnswer: 1
        },
        {
          id: 'q14',
          type: 'procedure',
          question: 'For reliable pH readings, what should be done between two different samples?',
          imagePath: '/instrument-images/image13.jpeg',
          options: [
            'Shake electrode in air and continue',
            'Rinse electrode with distilled water and gently blot',
            'Wipe electrode bulb with tissue vigorously',
            'Recalibrate with random solution every time'
          ],
          correctAnswer: 1
        },
        {
          id: 'q15',
          type: 'safety',
          question: 'Which practice is correct while operating a probe sonicator?',
          imagePath: '/instrument-images/image25.png',
          options: [
            'Run continuously at max power without cooling',
            'Use appropriate immersion depth and apply cooling control',
            'Keep the probe touching the beaker bottom',
            'Operate with loose probe connector for flexibility'
          ],
          correctAnswer: 1
        }
      ];
    }

    const knowledgeQuestions = [
      {
        id: 'q1',
        type: 'knowledge',
        question: `What is the primary function of the ${machine.name}?`,
        options: [
          machine.description,
          'To store laboratory equipment',
          'To perform administrative tasks',
          'None of the above'
        ],
        correctAnswer: 0
      },
      {
        id: 'q2',
        type: 'knowledge',
        question: 'Which of the following is a key component of this machine?',
        options: [
          'Control Panel',
          'Coffee Maker',
          'Printer',
          'Telephone'
        ],
        correctAnswer: 0
      },
      {
        id: 'q3',
        type: 'knowledge',
        question: 'What should you check before operating this machine?',
        options: [
          'Social media notifications',
          'Machine status and safety features',
          'Lunch menu',
          'Weather forecast'
        ],
        correctAnswer: 1
      },
      {
        id: 'q4',
        type: 'knowledge',
        question: 'What is the recommended maintenance schedule?',
        options: [
          'Never, machines maintain themselves',
          'Regular intervals as per manufacturer guidelines',
          'Only when it breaks',
          'Monthly cleaning only'
        ],
        correctAnswer: 1
      },
      {
        id: 'q5',
        type: 'safety',
        question: 'What is the FIRST thing you should do in case of an emergency?',
        options: [
          'Take a photo for documentation',
          'Press the emergency stop button',
          'Call your supervisor after finishing',
          'Continue working if issue seems minor'
        ],
        correctAnswer: 1
      },
      {
        id: 'q6',
        type: 'safety',
        question: 'Which PPE is required when operating this machine?',
        options: [
          'Casual clothing is fine',
          'Safety glasses and lab coat',
          'Only safety glasses',
          'No PPE needed for trained users'
        ],
        correctAnswer: 1
      },
      {
        id: 'q7',
        type: 'safety',
        question: 'If you notice a safety hazard, you should:',
        options: [
          'Ignore it if it seems minor',
          'Report it immediately and stop using the machine',
          'Try to fix it yourself',
          'Mention it casually later'
        ],
        correctAnswer: 1
      },
      {
        id: 'q8',
        type: 'safety',
        question: 'Who is responsible for lab safety?',
        options: [
          'Only the lab supervisor',
          'Only the safety officer',
          'Everyone using the lab',
          'Only the machine operator'
        ],
        correctAnswer: 2
      },
      {
        id: 'q9',
        type: 'procedure',
        question: 'What is the correct sequence for starting this machine?',
        options: [
          'Check safety, power on, initialize, verify status',
          'Power on immediately and start working',
          'Just press the start button',
          'Wait for supervisor to start it'
        ],
        correctAnswer: 0
      },
      {
        id: 'q10',
        type: 'procedure',
        question: 'After completing your work, you should:',
        options: [
          'Leave immediately',
          'Clean, shutdown properly, document usage',
          'Just turn off the power',
          'Leave it for the next user'
        ],
        correctAnswer: 1
      }
    ];

    return knowledgeQuestions;
  };

  const questions = generateQuestions();

  useEffect(() => {
    if (!machine || !trainingProgress?.trainingComplete) {
      navigate('/trainee');
      return;
    }

    let timer;
    if (testStarted && !testCompleted && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [testStarted, testCompleted, timeRemaining]);

  const handleStartTest = () => {
    setTestStarted(true);
  };

  const handleSelectAnswer = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleSubmitTest = () => {
    // Calculate score
    let correctAnswers = 0;
    questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / questions.length) * 100);
    const passed = score >= 80;

    const result = {
      machineId,
      machineName: machine.name,
      score,
      passed,
      correctAnswers,
      totalQuestions: questions.length,
      date: new Date().toISOString(),
      timeTaken: 1800 - timeRemaining
    };

    setTestResult(result);
    setTestCompleted(true);
    addTestResult(result);

    if (passed) {
      // Generate certificate
      const certificate = {
        id: `cert-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        machineId: machine.id,
        machineName: machine.name,
        issueDate: new Date().toISOString(),
        score: score,
        verificationCode: `CERT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
      };
      addCertificate(certificate);

      // Award points
      const points = user.points + 100;
      updateUser({ points, certificates: [...(user.certificates || []), certificate.id] });
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!machine) {
    return <div>Loading...</div>;
  }

  if (testCompleted && testResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="card text-center animate-scale-in">
            {testResult.passed ? (
              <>
                <div className="flex justify-center mb-6">
                  <div className="bg-success-100 p-6 rounded-full">
                    <Trophy className="text-success-600" size={64} />
                  </div>
                </div>
                <h1 className="text-4xl font-bold text-success-600 mb-4">
                  Congratulations! 🎉
                </h1>
                <p className="text-xl text-gray-700 mb-8">
                  You've successfully passed the certification test for {machine.name}!
                </p>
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
                <p className="text-xl text-gray-700 mb-8">
                  You need to score at least 80% to pass. Review the training materials and try again.
                </p>
              </>
            )}

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 mb-2">{testResult.score}%</p>
                <p className="text-sm text-gray-600">Final Score</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 mb-2">
                  {testResult.correctAnswers}/{testResult.totalQuestions}
                </p>
                <p className="text-sm text-gray-600">Correct Answers</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 mb-2">
                  {formatTime(testResult.timeTaken)}
                </p>
                <p className="text-sm text-gray-600">Time Taken</p>
              </div>
            </div>

            {testResult.passed && (
              <div className="bg-success-50 border border-success-200 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Award className="text-success-600" size={24} />
                  <p className="font-bold text-success-900">+100 Training Points Earned!</p>
                </div>
                <p className="text-success-700">
                  Your digital certificate has been generated and is now available.
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => navigate('/trainee')}
                className="flex-1 btn-secondary"
              >
                Back to Dashboard
              </button>
              {testResult.passed ? (
                <button
                  onClick={() => navigate(`/certificate/cert-${Date.now()}`)}
                  className="flex-1 btn-success flex items-center justify-center gap-2"
                >
                  <Award size={18} />
                  View Certificate
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/training/${machineId}`)}
                  className="flex-1 btn-primary"
                >
                  Review Training
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="card animate-scale-in">
            <div className="flex justify-center mb-6">
              <div className="bg-primary-100 p-6 rounded-full">
                <Target className="text-primary-600" size={64} />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-center mb-4">Certification Test</h1>
            <h2 className="text-xl text-center text-gray-700 mb-8">{machine.name}</h2>

            <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-6">
              <h3 className="font-bold text-lg mb-4 text-primary-900">Test Information:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                  <span><strong>{questions.length} questions</strong> covering knowledge, safety, and procedures</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                  <span><strong>30 minutes</strong> to complete the test</span>
                </li>
                <li className="flex items-start gap-3">
                  <Trophy className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                  <span><strong>80% passing score</strong> required for certification</span>
                </li>
                <li className="flex items-start gap-3">
                  <Zap className="text-primary-600 flex-shrink-0 mt-1" size={20} />
                  <span><strong>+100 points</strong> upon successful completion</span>
                </li>
              </ul>
            </div>

            <div className="bg-warning-50 border border-warning-200 rounded-lg p-6 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-warning-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-warning-900 mb-2">Important Notes:</p>
                  <ul className="text-warning-800 space-y-1 text-sm">
                    <li>• Once started, the test cannot be paused</li>
                    <li>• You must complete all questions within the time limit</li>
                    <li>• Review your answers before submitting</li>
                    <li>• If you fail, you can retake after reviewing materials</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => navigate(-1)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleStartTest}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <Target size={18} />
                Start Test
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestionData = questions[currentQuestion];
  const isAnswered = answers[currentQuestionData.id] !== undefined;
  const testProgress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{machine.name} - Certification Test</h1>
              <p className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Time Remaining</p>
                <p className={`font-bold text-2xl ${
                  timeRemaining < 300 ? 'text-danger-600 animate-pulse' : 'text-primary-600'
                }`}>
                  {formatTime(timeRemaining)}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-600 transition-all duration-300"
                style={{ width: `${testProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card mb-6 animate-fade-in">
          <div className="mb-6">
            <span className={`badge mb-4 ${
              currentQuestionData.type === 'safety' ? 'badge-danger' :
              currentQuestionData.type === 'knowledge' ? 'badge-primary' :
              'badge-warning'
            }`}>
              {currentQuestionData.type.toUpperCase()}
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {currentQuestionData.question}
            </h2>
            {currentQuestionData.imagePath && (
              <img
                src={currentQuestionData.imagePath}
                alt="Question reference"
                className="w-full max-w-2xl rounded-lg border border-gray-200 mb-4"
              />
            )}
          </div>

          <div className="space-y-3">
            {currentQuestionData.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(currentQuestionData.id, index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  answers[currentQuestionData.id] === index
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    answers[currentQuestionData.id] === index
                      ? 'border-primary-600 bg-primary-600'
                      : 'border-gray-300'
                  }`}>
                    {answers[currentQuestionData.id] === index && (
                      <CheckCircle className="text-white" size={16} />
                    )}
                  </div>
                  <span className="font-medium text-gray-900">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              {Object.keys(answers).length} of {questions.length} answered
            </p>
          </div>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmitTest}
              disabled={Object.keys(answers).length !== questions.length}
              className="btn-success disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <CheckCircle size={18} />
              Submit Test
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="btn-primary"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestModule;
