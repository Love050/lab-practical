import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [machines, setMachines] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [userProgress, setUserProgress] = useState({});
  const [testResults, setTestResults] = useState([]);
  const [users, setUsers] = useState([]);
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

    const demoMachines = [
      {
        id: 'cnc-001',
        name: 'CNC Milling Machine',
        category: 'Machining',
        difficulty: 'Advanced',
        estimatedTime: '4 hours',
        description: 'Computer Numerical Control milling machine for precision manufacturing',
        safetyLevel: 'High Risk',
        prerequisites: ['Basic Machining', 'Blueprint Reading'],
        thumbnail: '🏭',
        sections: [
          {
            id: 's1',
            title: 'Introduction to CNC',
            type: 'video',
            duration: '15 min',
            content: 'Overview of CNC technology and applications'
          },
          {
            id: 's2',
            title: 'Machine Components',
            type: 'diagram',
            duration: '20 min',
            content: 'Detailed breakdown of CNC machine parts'
          },
          {
            id: 's3',
            title: 'Safety Protocols',
            type: 'text',
            duration: '25 min',
            content: 'Critical safety procedures and emergency protocols'
          },
          {
            id: 's4',
            title: 'Operating Procedures',
            type: 'video',
            duration: '30 min',
            content: 'Step-by-step operating instructions'
          },
          {
            id: 's5',
            title: 'Maintenance & Shutdown',
            type: 'text',
            duration: '15 min',
            content: 'Proper cleaning and shutdown procedures'
          }
        ]
      },
      {
        id: 'laser-001',
        name: 'Laser Cutting Machine',
        category: 'Fabrication',
        difficulty: 'Intermediate',
        estimatedTime: '3 hours',
        description: 'High-precision laser cutter for metal and plastic materials',
        safetyLevel: 'High Risk',
        prerequisites: ['Lab Safety Basics'],
        thumbnail: '⚡',
        sections: [
          {
            id: 's1',
            title: 'Laser Technology Basics',
            type: 'video',
            duration: '12 min',
            content: 'How laser cutting works'
          },
          {
            id: 's2',
            title: 'Material Selection',
            type: 'text',
            duration: '10 min',
            content: 'Choosing appropriate materials'
          },
          {
            id: 's3',
            title: 'Safety Equipment & PPE',
            type: 'diagram',
            duration: '15 min',
            content: 'Required protective equipment'
          },
          {
            id: 's4',
            title: 'Machine Operation',
            type: 'video',
            duration: '25 min',
            content: 'Operating the laser cutter safely'
          }
        ]
      },
      {
        id: '3dprint-001',
        name: '3D Printer - FDM',
        category: 'Additive Manufacturing',
        difficulty: 'Beginner',
        estimatedTime: '2 hours',
        description: 'Fused Deposition Modeling 3D printer for prototyping',
        safetyLevel: 'Medium Risk',
        prerequisites: [],
        thumbnail: '🖨️',
        sections: [
          {
            id: 's1',
            title: '3D Printing Fundamentals',
            type: 'video',
            duration: '15 min',
            content: 'Introduction to additive manufacturing'
          },
          {
            id: 's2',
            title: 'Printer Setup',
            type: 'diagram',
            duration: '20 min',
            content: 'Loading filament and bed leveling'
          },
          {
            id: 's3',
            title: 'Slicing Software',
            type: 'text',
            duration: '25 min',
            content: 'Preparing files for printing'
          },
          {
            id: 's4',
            title: 'Print Management',
            type: 'video',
            duration: '15 min',
            content: 'Monitoring and troubleshooting prints'
          }
        ]
      },
      {
        id: 'spectro-001',
        name: 'Spectrophotometer',
        category: 'Analysis',
        difficulty: 'Intermediate',
        estimatedTime: '2.5 hours',
        description: 'UV-Vis spectrophotometer for chemical analysis',
        safetyLevel: 'Low Risk',
        prerequisites: ['Chemistry Basics'],
        thumbnail: '🔬',
        sections: [
          {
            id: 's1',
            title: 'Spectroscopy Principles',
            type: 'text',
            duration: '20 min',
            content: 'Theory of light absorption'
          },
          {
            id: 's2',
            title: 'Instrument Components',
            type: 'diagram',
            duration: '15 min',
            content: 'Understanding the spectrophotometer'
          },
          {
            id: 's3',
            title: 'Sample Preparation',
            type: 'video',
            duration: '18 min',
            content: 'Preparing samples for analysis'
          },
          {
            id: 's4',
            title: 'Data Collection',
            type: 'video',
            duration: '20 min',
            content: 'Running tests and collecting data'
          }
        ]
      },
      {
        id: 'oscillo-001',
        name: 'Digital Oscilloscope',
        category: 'Electronics',
        difficulty: 'Intermediate',
        estimatedTime: '2 hours',
        description: 'Digital oscilloscope for waveform analysis',
        safetyLevel: 'Medium Risk',
        prerequisites: ['Basic Electronics'],
        thumbnail: '📊',
        sections: [
          {
            id: 's1',
            title: 'Oscilloscope Basics',
            type: 'video',
            duration: '15 min',
            content: 'Understanding signal analysis'
          },
          {
            id: 's2',
            title: 'Controls and Settings',
            type: 'diagram',
            duration: '20 min',
            content: 'Front panel overview'
          },
          {
            id: 's3',
            title: 'Probe Connection',
            type: 'video',
            duration: '12 min',
            content: 'Proper probe setup and calibration'
          },
          {
            id: 's4',
            title: 'Measurement Techniques',
            type: 'text',
            duration: '18 min',
            content: 'Taking accurate measurements'
          }
        ]
      },
      {
        id: 'autoclave-001',
        name: 'Laboratory Autoclave',
        category: 'Sterilization',
        difficulty: 'Beginner',
        estimatedTime: '1.5 hours',
        description: 'Steam sterilization autoclave for laboratory equipment',
        safetyLevel: 'Medium Risk',
        prerequisites: ['Lab Safety Basics'],
        thumbnail: '🔥',
        sections: [
          {
            id: 's1',
            title: 'Sterilization Principles',
            type: 'text',
            duration: '10 min',
            content: 'How autoclaves work'
          },
          {
            id: 's2',
            title: 'Loading Procedures',
            type: 'video',
            duration: '15 min',
            content: 'Proper loading techniques'
          },
          {
            id: 's3',
            title: 'Cycle Selection',
            type: 'diagram',
            duration: '12 min',
            content: 'Choosing the right sterilization cycle'
          },
          {
            id: 's4',
            title: 'Safety & Unloading',
            type: 'video',
            duration: '13 min',
            content: 'Safe unloading of sterilized items'
          }
        ]
      }
    ];

    setMachines(demoMachines);

    // Initialize user progress
    const initialProgress = {};
    demoMachines.forEach(machine => {
      initialProgress[machine.id] = {
        started: false,
        sectionsCompleted: [],
        percentComplete: 0,
        lastAccessed: null,
        trainingComplete: false,
        testPassed: false
      };
    });
    setUserProgress(initialProgress);
  };

  const updateProgress = (machineId, sectionId) => {
    setUserProgress(prev => {
      const machineProgress = prev[machineId] || {
        started: false,
        sectionsCompleted: [],
        percentComplete: 0,
        lastAccessed: null,
        trainingComplete: false,
        testPassed: false
      };

      const machine = machines.find(m => m.id === machineId);
      const sectionsCompleted = machineProgress.sectionsCompleted.includes(sectionId)
        ? machineProgress.sectionsCompleted
        : [...machineProgress.sectionsCompleted, sectionId];

      const percentComplete = (sectionsCompleted.length / machine.sections.length) * 100;
      const trainingComplete = percentComplete === 100;

      return {
        ...prev,
        [machineId]: {
          started: true,
          sectionsCompleted,
          percentComplete,
          lastAccessed: new Date().toISOString(),
          trainingComplete,
          testPassed: machineProgress.testPassed
        }
      };
    });
  };

  const addTestResult = (result) => {
    setTestResults(prev => [...prev, result]);
    
    if (result.passed) {
      setUserProgress(prev => ({
        ...prev,
        [result.machineId]: {
          ...prev[result.machineId],
          testPassed: true
        }
      }));
    }
  };

  const addCertificate = (certificate) => {
    setCertificates(prev => [...prev, certificate]);
  };

  const addAssignment = (assignment) => {
    setAssignments(prev => [...prev, {
      ...assignment,
      id: `assign-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    }]);
  };

  const addUser = (user) => {
    setUsers(prev => [...prev, {
      ...user,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString()
    }]);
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
    machines,
    assignments,
    certificates,
    userProgress,
    testResults,
    users,
    labRules,
    rulesProgress,
    updateProgress,
    addTestResult,
    addCertificate,
    addAssignment,
    addUser,
    updateRulesProgress,
    markRulesTestPassed,
    setMachines,
    setAssignments,
    setUsers
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
