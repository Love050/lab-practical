import React, { createContext, useContext, useState, useEffect } from 'react';
import { labsDatabase, getLabsForUser } from '../data/labsData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [certificates, setCertificates] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [testResults, setTestResults] = useState([]);
  const [labRules, setLabRules] = useState([]);
  const [rulesProgress, setRulesProgress] = useState({});

  useEffect(() => {
    // Initialize demo data
    initializeDemoData();
  }, []);

  const initializeDemoData = () => {
    // Initialize Lab Rules
    const initialLabRules = [
      {
        id: 'rule-1',
        title: 'Personal Protective Equipment (PPE)',
        content: 'All personnel must wear appropriate PPE including safety glasses, lab coats, closed-toe shoes, and gloves when required. Never enter the lab without proper safety equipment.',
        mandatory: true,
        order: 1
      },
      {
        id: 'rule-2',
        title: 'Emergency Procedures',
        content: 'Familiarize yourself with emergency exits, fire extinguisher locations, emergency stop buttons, and first aid kits. In case of emergency, press the emergency stop button and evacuate immediately.',
        mandatory: true,
        order: 2
      },
      {
        id: 'rule-3',
        title: 'Machine Operation Safety',
        content: 'Never operate machinery without proper training and authorization. Always inspect equipment before use. Report any malfunctions immediately. Never bypass safety features.',
        mandatory: true,
        order: 3
      },
      {
        id: 'rule-4',
        title: 'Lab Conduct and Hygiene',
        content: 'No food or drinks in the lab. Keep work areas clean and organized. Dispose of waste properly. Wash hands before leaving the lab. Report all accidents, no matter how minor.',
        mandatory: true,
        order: 4
      },
      {
        id: 'rule-5',
        title: 'Equipment Access Control',
        content: 'Only certified personnel may operate lab equipment. Never leave equipment unattended while in operation. Log all equipment usage. Return equipment to proper storage after use.',
        mandatory: true,
        order: 5
      }
    ];
    setLabRules(initialLabRules);
  };

  // Get labs for a specific user profile
  const getLabsForProfile = (course, branch, year) => {
    return getLabsForUser(course, branch, year);
  };

  // Generate training sections for each lab
  const getLabSections = (labId) => {
    // Generate generic sections based on lab properties
    return [
      {
        id: 's1',
        title: 'Introduction & Theory',
        type: 'video',
        duration: '15 min',
        content: 'Overview of lab principles and applications'
      },
      {
        id: 's2',
        title: 'Equipment & Components',
        type: 'diagram',
        duration: '20 min',
        content: 'Detailed breakdown of equipment and parts'
      },
      {
        id: 's3',
        title: 'Safety Protocols',
        type: 'text',
        duration: '15 min',
        content: 'Critical safety procedures and emergency protocols'
      },
      {
        id: 's4',
        title: 'Practical Procedures',
        type: 'video',
        duration: '30 min',
        content: 'Step-by-step practical instructions'
      },
      {
        id: 's5',
        title: 'Data Analysis & Cleanup',
        type: 'text',
        duration: '20 min',
        content: 'Recording results and proper cleanup procedures'
      }
    ];
  };

  const updateProgress = (labId, sectionId) => {
    setUserProgress(prev => {
      const labProgress = prev[labId] || {
        started: false,
        sectionsCompleted: [],
        percentComplete: 0,
        lastAccessed: null,
        trainingComplete: false,
        testPassed: false
      };

      const sections = getLabSections(labId);
      const sectionsCompleted = labProgress.sectionsCompleted.includes(sectionId)
        ? labProgress.sectionsCompleted
        : [...labProgress.sectionsCompleted, sectionId];

      const percentComplete = (sectionsCompleted.length / sections.length) * 100;
      const trainingComplete = percentComplete === 100;

      return {
        ...prev,
        [labId]: {
          started: true,
          sectionsCompleted,
          percentComplete,
          lastAccessed: new Date().toISOString(),
          trainingComplete,
          testPassed: labProgress.testPassed
        }
      };
    });
  };

  const addTestResult = (result) => {
    setTestResults(prev => [...prev, result]);
    
    if (result.passed) {
      setUserProgress(prev => ({
        ...prev,
        [result.labId]: {
          ...prev[result.labId],
          testPassed: true
        }
      }));
    }
  };

  const addCertificate = (certificate) => {
    setCertificates(prev => [...prev, certificate]);
  };

  const updateRulesProgress = (userId, ruleId) => {
    setRulesProgress(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        readRules: [...(prev[userId]?.readRules || []), ruleId],
        lastUpdated: new Date().toISOString()
      }
    }));
  };

  const markRulesTestPassed = (userId, score) => {
    setRulesProgress(prev => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        rulesTestPassed: score >= 85,
        rulesTestScore: score,
        testDate: new Date().toISOString()
      }
    }));
  };

  const value = {
    getLabsForProfile,
    getLabSections,
    certificates,
    userProgress,
    testResults,
    labRules,
    rulesProgress,
    updateProgress,
    addTestResult,
    addCertificate,
    updateRulesProgress,
    markRulesTestPassed
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
