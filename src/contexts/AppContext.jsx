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
    if (labId === 'bpharm-biotech') {
      return [
        {
          id: 's1',
          title: 'Biotechnology Lab Instrument Overview',
          type: 'video',
          duration: '18 min',
          imagePath: '/instrument-images/image3.jpeg',
          imageGallery: [
            '/instrument-images/image3.jpeg',
            '/instrument-images/image16.jpeg',
            '/instrument-images/image20.jpeg',
            '/instrument-images/image24.jpeg'
          ],
          content: 'This module covers six core biotechnology lab instruments: compound microscope, pH meter, analytical weighing balance, ultrasonic homogenizer (probe sonicator), heating mantle, and autoclave. The content follows your uploaded DOCX for definition, principle, parts, and safe operation.'
        },
        {
          id: 's2',
          title: 'Compound Microscope: Principle and Parts',
          type: 'diagram',
          duration: '25 min',
          imagePath: '/instrument-images/image1.jpeg',
          imageGallery: [
            '/instrument-images/image26.png',
            '/instrument-images/image3.jpeg',
            '/instrument-images/image5.jpeg',
            '/instrument-images/image6.jpeg',
            '/instrument-images/image7.jpeg',
            '/instrument-images/image11.jpeg'
          ],
          content: 'A compound microscope uses an objective lens and eyepiece lens to produce high magnification. Light passes through the specimen, objective forms a real enlarged image, and the eyepiece produces the final virtual image.',
          keyFormula: 'Total Magnification = Objective Magnification x Eyepiece Magnification',
          components: [
            'Eyepiece (10x to 15x)',
            'Objective Lens (4x, 10x, 40x, 100x)',
            'Stage and Stage Clips',
            'Condenser and Iris Diaphragm',
            'Coarse and Fine Focus Knobs',
            'Illuminator and Base'
          ],
          workingSteps: [
            'Place and center the specimen slide on the mechanical stage.',
            'Start with low-power objective and adjust coarse focus first.',
            'Use fine focus for sharp image and adjust condenser/iris for clarity.',
            'Move to higher objective only after centering specimen at low power.'
          ]
        },
        {
          id: 's3',
          title: 'pH Meter: Electrochemical Working',
          type: 'text',
          duration: '22 min',
          imagePath: '/instrument-images/image12.jpeg',
          imageGallery: [
            '/instrument-images/image12.jpeg',
            '/instrument-images/image13.jpeg',
            '/instrument-images/image16.jpeg',
            '/instrument-images/image17.png',
            '/instrument-images/image18.jpeg'
          ],
          content: 'A pH meter measures acidity or alkalinity by detecting potential difference between a glass electrode and a reference electrode. Hydrogen ion concentration drives a millivolt signal that is amplified and converted into digital pH.',
          keyPoints: [
            'Scale: 0-7 acidic, 7 neutral, 7-14 alkaline',
            'Use pH 4.0, 7.0 and 10.0 buffers for calibration',
            'Temperature compensation improves accuracy',
            'Glass membrane is selective to hydrogen ions'
          ],
          workingSteps: [
            'Rinse electrode with distilled water and gently blot.',
            'Calibrate using standard buffers (4.0, 7.0, 10.0).',
            'Immerse probe in sample and wait for reading stabilization.',
            'Record pH and rinse probe before next sample.'
          ],
          safetyNote: 'Rinse electrode with distilled water between samples and never wipe the bulb aggressively.'
        },
        {
          id: 's4',
          title: 'Analytical Balance: Electromagnetic Force Restoration',
          type: 'text',
          duration: '20 min',
          imagePath: '/instrument-images/image20.jpeg',
          imageGallery: [
            '/instrument-images/image20.jpeg',
            '/instrument-images/image21.jpeg',
            '/instrument-images/image22.png',
            '/instrument-images/image23.png'
          ],
          content: 'Analytical balances measure mass with very high sensitivity. A load cell signal is balanced by electromagnetic counter-force, and electronics convert this force into precise digital mass values.',
          keyPoints: [
            'Typical accuracy: 0.1 mg to 0.01 mg',
            'Use draft shield to prevent air-current errors',
            'Always tare before sample addition',
            'Ensure leveling and periodic calibration'
          ],
          workingSteps: [
            'Check bubble level and ensure balance is leveled.',
            'Close draft shield doors and press tare with container in place.',
            'Add sample gently, wait for stable readout, and record mass.',
            'Clean pan/chamber and return balance to standby state.'
          ],
          safetyNote: 'Avoid placing hot, wet, or chemically reactive samples directly on the weighing pan.'
        },
        {
          id: 's5',
          title: 'Probe Sonicator: Cavitation-Based Homogenization',
          type: 'diagram',
          duration: '24 min',
          imagePath: '/instrument-images/image24.jpeg',
          imageGallery: [
            '/instrument-images/image24.jpeg',
            '/instrument-images/image25.png'
          ],
          content: 'Probe sonicators operate at ultrasonic frequencies (typically 20-40 kHz). The probe tip generates cavitation bubbles whose collapse disrupts cells and disperses particles.',
          components: [
            'Piezoelectric Transducer',
            'Titanium Probe/Horn',
            'Power and Frequency Control Unit',
            'Timer and Pulse Mode Controls',
            'Temperature Sensor',
            'Cooling Setup (Ice Bath/Jacket)'
          ],
          keyFormula: 'Frequency range for probe sonication: 20 kHz to 40 kHz',
          workingSteps: [
            'Set probe depth and power level according to sample volume.',
            'Keep tube in ice bath or cooling jacket to control temperature.',
            'Run sonication in pulse mode when needed for sensitive samples.',
            'Stop, inspect temperature, and clean probe tip after run.'
          ]
        },
        {
          id: 's6',
          title: 'Heating Mantle: Construction and Use',
          type: 'text',
          duration: '20 min',
          content: 'Heating mantles provide uniform flame-free heating using resistance wire and ceramic insulation. They are preferred for volatile solvents and controlled flask heating.',
          keyPoints: [
            'Heating mantle gives uniform 360-degree flask heating',
            'Use proper grounding and controlled rheostat settings',
            'No direct flame, reducing ignition risk',
            'Use matching flask size to avoid uneven heat transfer'
          ],
          workingSteps: [
            'Inspect mantle body, cord, and controller before power-on.',
            'Seat flask properly in mantle cavity and clamp setup.',
            'Increase temperature gradually using rheostat/controller.',
            'Switch off, allow cooling, and disconnect safely after use.'
          ],
          safetyNote: 'Never operate a heating mantle with damaged fabric/insulation or without proper grounding.'
        },
        {
          id: 's7',
          title: 'Autoclave: Sterilization Principle and Safety',
          type: 'text',
          duration: '16 min',
          content: 'An autoclave sterilizes equipment using saturated steam under pressure. Standard ranges from the uploaded file are 121-134 C, 15-20 psi, and 10-60 minutes depending on load type and volume.',
          keyPoints: [
            'Sterilization depends on temperature, pressure, and exposure time',
            'Use compatible load packing to allow steam penetration',
            'Do not overfill chamber or block exhaust pathways',
            'Verify pressure release before door opening'
          ],
          workingSteps: [
            'Load materials with indicator strips and proper spacing.',
            'Set cycle parameters based on load category.',
            'Allow full cycle completion and pressure normalization.',
            'Open door cautiously, unload with heat-protective PPE.'
          ],
          safetyNote: 'Use heat-resistant gloves and face shield while handling hot glassware or unloading sterilized material.'
        }
      ];
    }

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

  const machines = Object.values(labsDatabase)
    .flatMap(courseData => Object.values(courseData))
    .flatMap(branchData => Object.values(branchData))
    .flatMap(yearLabs => yearLabs)
    .map(lab => ({
      ...lab,
      sections: getLabSections(lab.id)
    }));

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
    machines,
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
