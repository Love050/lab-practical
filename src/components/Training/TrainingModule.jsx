import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  ArrowLeft, CheckCircle, PlayCircle, FileText, 
  Image, Video, AlertTriangle, Award, Book, Clock 
} from 'lucide-react';

const TrainingModule = () => {
  const { machineId } = useParams();
  const { user } = useAuth();
  const { machines, userProgress, updateProgress } = useApp();
  const navigate = useNavigate();
  
  const [currentSection, setCurrentSection] = useState(0);
  const [safetyAcknowledged, setSafetyAcknowledged] = useState(false);
  const [showSafetyModal, setShowSafetyModal] = useState(true);

  const machine = machines.find(m => m.id === machineId);
  const progress = userProgress[machineId] || { sectionsCompleted: [], percentComplete: 0 };

  useEffect(() => {
    if (!machine) {
      navigate('/trainee');
    }
  }, [machine, navigate]);

  if (!machine) {
    return <div>Loading...</div>;
  }

  const handleSectionComplete = () => {
    const section = machine.sections[currentSection];
    updateProgress(machineId, section.id);
    
    if (currentSection < machine.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const handleAcknowledgeSafety = () => {
    if (safetyAcknowledged) {
      setShowSafetyModal(false);
    }
  };

  const getSectionIcon = (type) => {
    const icons = {
      video: <Video size={20} />,
      text: <FileText size={20} />,
      diagram: <Image size={20} />
    };
    return icons[type] || <Book size={20} />;
  };

  const renderSectionContent = (section) => {
    switch (section.type) {
      case 'video':
        return (
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="text-center md:text-left">
                <PlayCircle size={64} className="text-white mb-4 mx-auto md:mx-0" />
                <p className="text-white text-lg font-semibold">{section.title}</p>
                <p className="text-gray-300 mt-2">{section.content}</p>
              </div>
              {section.imagePath && (
                <img
                  src={section.imagePath}
                  alt={section.title}
                  className="w-full max-h-64 object-cover rounded-lg border border-gray-700"
                />
              )}
            </div>
            {section.imageGallery && section.imageGallery.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                {section.imageGallery.map((image, index) => (
                  <img
                    key={`${section.id}-gallery-${index}`}
                    src={image}
                    alt={`${section.title} visual ${index + 1}`}
                    className="w-full h-24 object-cover rounded-md border border-gray-700"
                  />
                ))}
              </div>
            )}
          </div>
        );
      
      case 'diagram':
        return (
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-8 mb-6">
            <div className="text-center">
              <Image size={64} className="text-primary-600 mx-auto mb-4" />
              <p className="text-lg font-semibold mb-2">{section.title}</p>
              <p className="text-gray-700">{section.content}</p>
              {section.keyFormula && (
                <div className="mt-4 bg-white border border-primary-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-primary-800">{section.keyFormula}</p>
                </div>
              )}
              {section.imagePath && (
                <img
                  src={section.imagePath}
                  alt={section.title}
                  className="mx-auto mt-6 w-full max-w-xl rounded-lg border border-primary-200"
                />
              )}
              {section.imageGallery && section.imageGallery.length > 0 && (
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {section.imageGallery.map((image, index) => (
                    <img
                      key={`${section.id}-diagram-gallery-${index}`}
                      src={image}
                      alt={`${section.title} diagram ${index + 1}`}
                      className="w-full h-32 object-cover rounded-md border border-primary-200 bg-white"
                    />
                  ))}
                </div>
              )}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                {(section.components || ['Component A', 'Component B', 'Component C', 'Component D', 'Component E', 'Component F']).map((comp, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="w-12 h-12 bg-primary-200 rounded-full mx-auto mb-2"></div>
                    <p className="text-sm font-medium">{comp}</p>
                  </div>
                ))}
              </div>
              {section.workingSteps && section.workingSteps.length > 0 && (
                <div className="mt-6 bg-white border border-primary-200 rounded-lg p-4 text-left">
                  <p className="font-semibold text-primary-900 mb-2">Working Steps:</p>
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
                    {section.workingSteps.map((step, index) => (
                      <li key={`${section.id}-step-${index}`}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        );
      
      case 'text':
        return (
          <div className="prose max-w-none mb-6">
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">{section.title}</h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>{section.content}</p>
                {section.imagePath && (
                  <img
                    src={section.imagePath}
                    alt={section.title}
                    className="w-full max-w-xl rounded-lg border border-gray-200"
                  />
                )}
                {section.imageGallery && section.imageGallery.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {section.imageGallery.map((image, index) => (
                      <img
                        key={`${section.id}-text-gallery-${index}`}
                        src={image}
                        alt={`${section.title} reference ${index + 1}`}
                        className="w-full h-24 object-cover rounded-md border border-gray-200"
                      />
                    ))}
                  </div>
                )}
                <div className="bg-primary-50 border-l-4 border-primary-500 p-4 my-4">
                  <p className="font-semibold text-primary-900">Key Points:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    {(section.keyPoints || [
                      'Always follow safety procedures',
                      'Check equipment before use',
                      'Maintain proper documentation',
                      'Report any issues immediately'
                    ]).map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
                {section.workingSteps && section.workingSteps.length > 0 && (
                  <div className="bg-secondary-50 border-l-4 border-secondary-500 p-4 my-4">
                    <p className="font-semibold text-secondary-900">Standard Working Sequence:</p>
                    <ol className="list-decimal list-inside mt-2 space-y-1 text-secondary-900">
                      {section.workingSteps.map((step, index) => (
                        <li key={`${section.id}-text-step-${index}`}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
                <div className="bg-warning-50 border-l-4 border-warning-500 p-4 my-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="text-warning-600 mt-1" size={20} />
                    <div>
                      <p className="font-semibold text-warning-900">Safety Warning</p>
                      <p className="text-warning-800 mt-1">{section.safetyNote || 'Always wear appropriate personal protective equipment (PPE) when operating this machine.'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return <div className="p-8 bg-gray-50 rounded-lg">{section.content}</div>;
    }
  };

  if (showSafetyModal) {
    return (
      <div className="min-h-screen bg-gray-900 bg-opacity-90 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full p-8 animate-scale-in">
          <div className="flex justify-center mb-6">
            <div className="bg-danger-100 p-4 rounded-full">
              <AlertTriangle className="text-danger-600" size={48} />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-center mb-4">Safety Acknowledgement</h2>
          <p className="text-gray-600 text-center mb-8">
            Before you begin training on the {machine.name}, please review and acknowledge the following safety requirements.
          </p>

          <div className="bg-danger-50 border border-danger-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-lg mb-4 text-danger-900">Required Personal Protective Equipment (PPE):</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-3">
                <CheckCircle className="text-danger-600" size={20} />
                <span>Safety glasses or face shield</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-danger-600" size={20} />
                <span>Lab coat or protective clothing</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-danger-600" size={20} />
                <span>Closed-toe shoes</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="text-danger-600" size={20} />
                <span>Gloves (when applicable)</span>
              </li>
            </ul>
          </div>

          <div className="bg-warning-50 border border-warning-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-lg mb-4 text-warning-900">Emergency Procedures:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Know the location of emergency stop buttons</li>
              <li>• Know the location of fire extinguishers</li>
              <li>• Know emergency exit routes</li>
              <li>• Report all accidents immediately</li>
            </ul>
          </div>

          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg mb-6">
            <input
              type="checkbox"
              id="safety-acknowledge"
              checked={safetyAcknowledged}
              onChange={(e) => setSafetyAcknowledged(e.target.checked)}
              className="mt-1 w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="safety-acknowledge" className="text-sm text-gray-700 cursor-pointer">
              I acknowledge that I have read and understood all safety requirements and emergency procedures. I confirm that I will wear appropriate PPE and follow all safety protocols during training and equipment operation.
            </label>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleAcknowledgeSafety}
              disabled={!safetyAcknowledged}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Training
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentSectionData = machine.sections[currentSection];
  const isLastSection = currentSection === machine.sections.length - 1;
  const isSectionCompleted = progress.sectionsCompleted.includes(currentSectionData.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Progress</p>
                <p className="font-bold text-lg text-primary-600">
                  {Math.round(progress.percentComplete)}%
                </p>
              </div>
              {progress.trainingComplete && (
                <button
                  onClick={() => navigate(`/test/${machineId}`)}
                  className="btn-success flex items-center gap-2"
                >
                  <Award size={18} />
                  Take Test
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Table of Contents */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">{machine.thumbnail}</span>
                <div>
                  <h2 className="font-bold text-lg">{machine.name}</h2>
                  <p className="text-sm text-gray-600">{machine.category}</p>
                </div>
              </div>

              <div className="space-y-2">
                {machine.sections.map((section, index) => {
                  const isCompleted = progress.sectionsCompleted.includes(section.id);
                  const isCurrent = index === currentSection;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setCurrentSection(index)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        isCurrent
                          ? 'bg-primary-100 border-2 border-primary-500'
                          : isCompleted
                          ? 'bg-success-50 border border-success-200'
                          : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-1">
                        {isCompleted ? (
                          <CheckCircle className="text-success-600 flex-shrink-0" size={20} />
                        ) : (
                          <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${
                            isCurrent ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                          }`}>
                            {isCurrent && <div className="w-full h-full rounded-full bg-white scale-50"></div>}
                          </div>
                        )}
                        <span className={`text-sm font-medium flex-1 ${
                          isCurrent ? 'text-primary-900' : 'text-gray-900'
                        }`}>
                          {section.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 ml-8 text-xs text-gray-600">
                        {getSectionIcon(section.type)}
                        <Clock size={14} />
                        <span>{section.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="card mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    {getSectionIcon(currentSectionData.type)}
                    <h1 className="text-3xl font-bold">{currentSectionData.title}</h1>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {currentSectionData.duration}
                    </span>
                    <span className="badge badge-primary">
                      Section {currentSection + 1} of {machine.sections.length}
                    </span>
                  </div>
                </div>
              </div>

              {renderSectionContent(currentSectionData)}

              <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                  disabled={currentSection === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous Section
                </button>

                {!isSectionCompleted ? (
                  <button
                    onClick={handleSectionComplete}
                    className="btn-success flex items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Mark as Complete
                  </button>
                ) : isLastSection ? (
                  <button
                    onClick={() => navigate(`/test/${machineId}`)}
                    className="btn-primary flex items-center gap-2 animate-pulse"
                  >
                    <Award size={18} />
                    Proceed to Test
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentSection(currentSection + 1)}
                    className="btn-primary"
                  >
                    Next Section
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

export default TrainingModule;
