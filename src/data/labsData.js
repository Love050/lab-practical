// Comprehensive Labs Database organized by Course, Branch, and Year

export const labsDatabase = {
  "B.PHARM": {
    "N/A": { // B.Pharm doesn't have branches
      1: [
        {
          id: 'bpharm-hap1',
          name: 'Human Anatomy & Physiology Lab – I',
          description: 'Foundation of human body structure and function',
          category: 'Biology',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🧬'
        },
        {
          id: 'bpharm-pa1',
          name: 'Pharmaceutical Analysis Lab – I',
          description: 'Basic analytical techniques for pharmaceutical substances',
          category: 'Analysis',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔬'
        },
        {
          id: 'bpharm-pharm1',
          name: 'Pharmaceutics Lab – I',
          description: 'Introduction to dosage forms and formulation',
          category: 'Formulation',
          estimatedTime: '4 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '💊'
        },
        {
          id: 'bpharm-inorg',
          name: 'Pharmaceutical Inorganic Chemistry Lab',
          description: 'Analysis and preparation of inorganic pharmaceuticals',
          category: 'Chemistry',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚗️'
        },
        {
          id: 'bpharm-comm',
          name: 'Communication Skills / Computer Applications Lab',
          description: 'Essential communication and computer skills for pharmacy',
          category: 'Skills',
          estimatedTime: '2 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💻'
        }
      ],
      2: [
        {
          id: 'bpharm-hap2',
          name: 'Human Anatomy & Physiology Lab – II',
          description: 'Advanced human physiology and pathology',
          category: 'Biology',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: ['Human Anatomy & Physiology Lab – I'],
          thumbnail: '🧬'
        },
        {
          id: 'bpharm-org1',
          name: 'Pharmaceutical Organic Chemistry Lab – I',
          description: 'Synthesis and analysis of organic pharmaceuticals',
          category: 'Chemistry',
          estimatedTime: '4 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '⚗️'
        },
        {
          id: 'bpharm-pa2',
          name: 'Pharmaceutical Analysis Lab – II',
          description: 'Advanced analytical techniques and instrumentation',
          category: 'Analysis',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Pharmaceutical Analysis Lab – I'],
          thumbnail: '🔬'
        },
        {
          id: 'bpharm-pharm2',
          name: 'Pharmaceutics Lab – II',
          description: 'Advanced formulation and processing techniques',
          category: 'Formulation',
          estimatedTime: '4 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Pharmaceutics Lab – I'],
          thumbnail: '💊'
        },
        {
          id: 'bpharm-physpharm',
          name: 'Physical Pharmaceutics Lab',
          description: 'Physical properties of drugs and dosage forms',
          category: 'Physical Chemistry',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚖️'
        }
      ],
      3: [
        {
          id: 'bpharm-org2',
          name: 'Pharmaceutical Organic Chemistry Lab – II',
          description: 'Advanced organic synthesis and characterization',
          category: 'Chemistry',
          estimatedTime: '4 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: ['Pharmaceutical Organic Chemistry Lab – I'],
          thumbnail: '⚗️'
        },
        {
          id: 'bpharm-medchem1',
          name: 'Medicinal Chemistry Lab – I',
          description: 'Drug design and structure-activity relationships',
          category: 'Drug Design',
          estimatedTime: '4 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '💉'
        },
        {
          id: 'bpharm-pharmaco1',
          name: 'Pharmacology Lab – I',
          description: 'Drug action and animal experimentation',
          category: 'Pharmacology',
          estimatedTime: '4 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🐁'
        },
        {
          id: 'bpharm-pharmacog1',
          name: 'Pharmacognosy Lab – I',
          description: 'Identification and analysis of natural drugs',
          category: 'Natural Products',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🌿'
        }
      ],
      4: [
        {
          id: 'bpharm-medchem2',
          name: 'Medicinal Chemistry Lab – II',
          description: 'Advanced drug synthesis and optimization',
          category: 'Drug Design',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Medicinal Chemistry Lab – I'],
          thumbnail: '💉'
        },
        {
          id: 'bpharm-pharmaco2',
          name: 'Pharmacology Lab – II',
          description: 'Advanced pharmacological testing and toxicology',
          category: 'Pharmacology',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Pharmacology Lab – I'],
          thumbnail: '🐁'
        },
        {
          id: 'bpharm-pharmacog2',
          name: 'Pharmacognosy Lab – II',
          description: 'Advanced phytochemistry and herbal analysis',
          category: 'Natural Products',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Pharmacognosy Lab – I'],
          thumbnail: '🌿'
        },
        {
          id: 'bpharm-biopk',
          name: 'Biopharmaceutics & Pharmacokinetics Lab',
          description: 'Drug absorption, distribution, metabolism, and excretion',
          category: 'Pharmacokinetics',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📊'
        },
        {
          id: 'bpharm-biotech',
          name: 'Pharmaceutical Biotechnology Lab',
          description: 'Recombinant DNA technology and biopharmaceuticals',
          category: 'Biotechnology',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🧫'
        },
        {
          id: 'bpharm-qc',
          name: 'Quality Control / Industrial Pharmacy Lab',
          description: 'GMP compliance and quality assurance',
          category: 'Industry',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '✅'
        },
        {
          id: 'bpharm-project',
          name: 'Project / Research Lab',
          description: 'Independent research project in pharmaceutical sciences',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🔬'
        }
      ]
    }
  },

  "B.TECH": {
    "Common First Year": {
      1: [
        {
          id: 'btech-physics',
          name: 'Engineering Physics Lab',
          description: 'Fundamental physics experiments for engineers',
          category: 'Physics',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '⚛️'
        },
        {
          id: 'btech-chemistry',
          name: 'Engineering Chemistry Lab',
          description: 'Chemical analysis and material testing',
          category: 'Chemistry',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🧪'
        },
        {
          id: 'btech-electrical',
          name: 'Basic Electrical Engineering Lab',
          description: 'Electrical circuits and measurements',
          category: 'Electrical',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚡'
        },
        {
          id: 'btech-programming',
          name: 'Programming Lab (C / Python)',
          description: 'Introduction to programming fundamentals',
          category: 'Computing',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💻'
        },
        {
          id: 'btech-drawing',
          name: 'Engineering Drawing / Workshop',
          description: 'Technical drawing and basic workshop practices',
          category: 'Workshop',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📐'
        }
      ]
    },

    "Computer Science / IT": {
      2: [
        {
          id: 'cs-ds',
          name: 'Data Structures Lab',
          description: 'Implementation of arrays, linked lists, trees, graphs',
          category: 'Programming',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: ['Programming Lab'],
          thumbnail: '🗂️'
        },
        {
          id: 'cs-oop',
          name: 'Object-Oriented Programming Lab (Java/C++)',
          description: 'OOP concepts, classes, inheritance, polymorphism',
          category: 'Programming',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: ['Programming Lab'],
          thumbnail: '☕'
        },
        {
          id: 'cs-dld',
          name: 'Digital Logic Design Lab',
          description: 'Logic gates, flip-flops, combinational circuits',
          category: 'Hardware',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🔌'
        },
        {
          id: 'cs-dbms',
          name: 'Database Management Systems Lab',
          description: 'SQL, database design, normalization',
          category: 'Database',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🗄️'
        }
      ],
      3: [
        {
          id: 'cs-os',
          name: 'Operating Systems Lab',
          description: 'Process scheduling, memory management, file systems',
          category: 'Systems',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: ['Data Structures Lab'],
          thumbnail: '🖥️'
        },
        {
          id: 'cs-cn',
          name: 'Computer Networks Lab',
          description: 'Network protocols, socket programming, packet analysis',
          category: 'Networking',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🌐'
        },
        {
          id: 'cs-se',
          name: 'Software Engineering Lab',
          description: 'SDLC, UML diagrams, testing, project management',
          category: 'Software',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🛠️'
        },
        {
          id: 'cs-web',
          name: 'Web Technologies Lab',
          description: 'HTML, CSS, JavaScript, full-stack development',
          category: 'Web',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🌍'
        },
        {
          id: 'cs-python',
          name: 'Python / AI / ML Lab',
          description: 'Python programming with AI and ML libraries',
          category: 'AI/ML',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🐍'
        }
      ],
      4: [
        {
          id: 'cs-ml',
          name: 'Machine Learning Lab',
          description: 'Regression, classification, clustering algorithms',
          category: 'AI/ML',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Python / AI / ML Lab'],
          thumbnail: '🤖'
        },
        {
          id: 'cs-ai',
          name: 'Artificial Intelligence Lab',
          description: 'Search algorithms, neural networks, deep learning',
          category: 'AI/ML',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🧠'
        },
        {
          id: 'cs-cloud',
          name: 'Cloud Computing Lab',
          description: 'AWS, Azure, containerization, microservices',
          category: 'Cloud',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '☁️'
        },
        {
          id: 'cs-bigdata',
          name: 'Big Data Analytics Lab',
          description: 'Hadoop, Spark, data processing pipelines',
          category: 'Big Data',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '📊'
        },
        {
          id: 'cs-security',
          name: 'Cyber Security Lab',
          description: 'Cryptography, network security, ethical hacking',
          category: 'Security',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Computer Networks Lab'],
          thumbnail: '🔒'
        },
        {
          id: 'cs-project',
          name: 'Project / Research Lab',
          description: 'Major project in CS/IT domain',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🚀'
        }
      ]
    },

    "Mechanical Engineering": {
      2: [
        {
          id: 'mech-em',
          name: 'Engineering Mechanics Lab',
          description: 'Statics, dynamics, force analysis',
          category: 'Mechanics',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚙️'
        },
        {
          id: 'mech-material',
          name: 'Material Science Lab',
          description: 'Material properties, testing, metallurgy',
          category: 'Materials',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔩'
        },
        {
          id: 'mech-mfg',
          name: 'Manufacturing Processes Lab',
          description: 'Machining, casting, welding, forming',
          category: 'Manufacturing',
          estimatedTime: '4 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🏭'
        },
        {
          id: 'mech-drawing',
          name: 'Machine Drawing Lab',
          description: 'Technical drawings, CAD fundamentals',
          category: 'Design',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '📐'
        }
      ],
      3: [
        {
          id: 'mech-fluid',
          name: 'Fluid Mechanics Lab',
          description: 'Flow measurement, pumps, turbines',
          category: 'Fluids',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '💧'
        },
        {
          id: 'mech-heat',
          name: 'Heat Transfer Lab',
          description: 'Conduction, convection, radiation experiments',
          category: 'Thermal',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔥'
        },
        {
          id: 'mech-dom',
          name: 'Dynamics of Machines Lab',
          description: 'Balancing, vibration, governors',
          category: 'Dynamics',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Engineering Mechanics Lab'],
          thumbnail: '⚙️'
        },
        {
          id: 'mech-metrology',
          name: 'Metrology & Measurements Lab',
          description: 'Precision measurement instruments and techniques',
          category: 'Measurement',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '📏'
        }
      ],
      4: [
        {
          id: 'mech-cadcam',
          name: 'CAD / CAM Lab',
          description: 'Advanced CAD modeling and CAM programming',
          category: 'Design',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Machine Drawing Lab'],
          thumbnail: '💻'
        },
        {
          id: 'mech-cnc',
          name: 'CNC / Automation Lab',
          description: 'CNC programming, robotics, PLC',
          category: 'Automation',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Manufacturing Processes Lab'],
          thumbnail: '🤖'
        },
        {
          id: 'mech-auto',
          name: 'Automobile Engineering Lab',
          description: 'Engine testing, vehicle systems',
          category: 'Automobile',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🚗'
        },
        {
          id: 'mech-robotics',
          name: 'Robotics / Mechatronics Lab',
          description: 'Robot design, sensors, actuators',
          category: 'Robotics',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🦾'
        },
        {
          id: 'mech-project',
          name: 'Project Lab',
          description: 'Major mechanical engineering project',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🔧'
        }
      ]
    },

    "Electrical Engineering": {
      2: [
        {
          id: 'elec-machines1',
          name: 'Electrical Machines – I Lab',
          description: 'DC machines, transformers',
          category: 'Machines',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'High Risk',
          prerequisites: ['Basic Electrical Engineering Lab'],
          thumbnail: '⚡'
        },
        {
          id: 'elec-network',
          name: 'Network Analysis Lab',
          description: 'Circuit theorems, AC/DC analysis',
          category: 'Circuits',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔌'
        },
        {
          id: 'elec-electronics',
          name: 'Basic Electronics Lab',
          description: 'Diodes, transistors, amplifiers',
          category: 'Electronics',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📟'
        }
      ],
      3: [
        {
          id: 'elec-machines2',
          name: 'Electrical Machines – II Lab',
          description: 'Induction motors, synchronous machines',
          category: 'Machines',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: ['Electrical Machines – I Lab'],
          thumbnail: '⚡'
        },
        {
          id: 'elec-pe',
          name: 'Power Electronics Lab',
          description: 'Rectifiers, inverters, converters',
          category: 'Power Electronics',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: ['Basic Electronics Lab'],
          thumbnail: '🔋'
        },
        {
          id: 'elec-control',
          name: 'Control Systems Lab',
          description: 'Controllers, stability analysis',
          category: 'Control',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🎛️'
        },
        {
          id: 'elec-measure',
          name: 'Measurements & Instrumentation Lab',
          description: 'Transducers, measuring instruments',
          category: 'Instrumentation',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📊'
        }
      ],
      4: [
        {
          id: 'elec-power',
          name: 'Power Systems Lab',
          description: 'Transmission lines, protection, load flow',
          category: 'Power Systems',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Electrical Machines – II Lab'],
          thumbnail: '🗼'
        },
        {
          id: 'elec-hv',
          name: 'High Voltage Engineering Lab',
          description: 'Insulation testing, breakdown phenomena',
          category: 'High Voltage',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '⚠️'
        },
        {
          id: 'elec-renewable',
          name: 'Renewable Energy Lab',
          description: 'Solar, wind, energy storage systems',
          category: 'Renewable Energy',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '☀️'
        },
        {
          id: 'elec-smartgrid',
          name: 'Smart Grid / SCADA Lab',
          description: 'Smart grid technologies, automation',
          category: 'Smart Grid',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Power Systems Lab'],
          thumbnail: '🌐'
        },
        {
          id: 'elec-project',
          name: 'Project Lab',
          description: 'Major electrical engineering project',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '⚡'
        }
      ]
    },

    "Electronics & Communication (ECE)": {
      2: [
        {
          id: 'ece-analog',
          name: 'Analog Electronics Lab',
          description: 'Amplifiers, oscillators, op-amps',
          category: 'Electronics',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Basic Electronics Lab'],
          thumbnail: '📡'
        },
        {
          id: 'ece-digital',
          name: 'Digital Electronics Lab',
          description: 'Logic circuits, counters, registers',
          category: 'Electronics',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💾'
        },
        {
          id: 'ece-network',
          name: 'Network Theory Lab',
          description: 'Circuit analysis, network theorems',
          category: 'Circuits',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔌'
        }
      ],
      3: [
        {
          id: 'ece-micro',
          name: 'Microprocessors & Microcontrollers Lab',
          description: '8085, 8086, ARM programming',
          category: 'Embedded',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: ['Digital Electronics Lab'],
          thumbnail: '🖥️'
        },
        {
          id: 'ece-comm',
          name: 'Communication Systems Lab',
          description: 'AM, FM, modulation techniques',
          category: 'Communication',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '📻'
        },
        {
          id: 'ece-signals',
          name: 'Signals & Systems Lab',
          description: 'Signal processing, Fourier analysis',
          category: 'Signal Processing',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '📈'
        },
        {
          id: 'ece-vlsi',
          name: 'VLSI Design Lab',
          description: 'IC design, Verilog/VHDL',
          category: 'VLSI',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: ['Digital Electronics Lab'],
          thumbnail: '💻'
        }
      ],
      4: [
        {
          id: 'ece-embedded',
          name: 'Embedded Systems Lab',
          description: 'Real-time systems, IoT devices',
          category: 'Embedded',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Microprocessors & Microcontrollers Lab'],
          thumbnail: '🔧'
        },
        {
          id: 'ece-wireless',
          name: 'Wireless Communication Lab',
          description: 'Mobile communication, antennas',
          category: 'Communication',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Communication Systems Lab'],
          thumbnail: '📡'
        },
        {
          id: 'ece-dsp',
          name: 'DSP Lab',
          description: 'Digital signal processing algorithms',
          category: 'Signal Processing',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Signals & Systems Lab'],
          thumbnail: '📊'
        },
        {
          id: 'ece-iot',
          name: 'IoT Lab',
          description: 'Internet of Things applications',
          category: 'IoT',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Embedded Systems Lab'],
          thumbnail: '🌐'
        },
        {
          id: 'ece-project',
          name: 'Project / Research Lab',
          description: 'Major ECE project',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🚀'
        }
      ]
    },

    "Civil Engineering": {
      2: [
        {
          id: 'civil-geology',
          name: 'Engineering Geology Lab',
          description: 'Rock identification, soil formation',
          category: 'Geology',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🪨'
        },
        {
          id: 'civil-survey',
          name: 'Surveying Lab',
          description: 'Leveling, theodolite, total station',
          category: 'Surveying',
          estimatedTime: '4 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📐'
        },
        {
          id: 'civil-materials',
          name: 'Building Materials Lab',
          description: 'Cement, aggregates, concrete testing',
          category: 'Materials',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🏗️'
        }
      ],
      3: [
        {
          id: 'civil-som',
          name: 'Strength of Materials Lab',
          description: 'Tension, compression, bending tests',
          category: 'Structures',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Building Materials Lab'],
          thumbnail: '💪'
        },
        {
          id: 'civil-fluid',
          name: 'Fluid Mechanics Lab',
          description: 'Hydraulics, flow measurement',
          category: 'Hydraulics',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '💧'
        },
        {
          id: 'civil-geotech',
          name: 'Geotechnical Engineering Lab',
          description: 'Soil testing, bearing capacity',
          category: 'Geotechnical',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Engineering Geology Lab'],
          thumbnail: '⛏️'
        },
        {
          id: 'civil-transport',
          name: 'Transportation Engineering Lab',
          description: 'Pavement design, traffic analysis',
          category: 'Transportation',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🚗'
        }
      ],
      4: [
        {
          id: 'civil-env',
          name: 'Environmental Engineering Lab',
          description: 'Water quality, wastewater treatment',
          category: 'Environmental',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🌍'
        },
        {
          id: 'civil-structural',
          name: 'Structural Engineering Lab',
          description: 'Structural analysis, design software',
          category: 'Structures',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Strength of Materials Lab'],
          thumbnail: '🏢'
        },
        {
          id: 'civil-concrete',
          name: 'Concrete Technology Lab',
          description: 'Mix design, advanced concrete testing',
          category: 'Materials',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Building Materials Lab'],
          thumbnail: '🧱'
        },
        {
          id: 'civil-gis',
          name: 'GIS / Remote Sensing Lab',
          description: 'Geographic information systems',
          category: 'GIS',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: ['Surveying Lab'],
          thumbnail: '🗺️'
        },
        {
          id: 'civil-project',
          name: 'Project Lab',
          description: 'Major civil engineering project',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🏗️'
        }
      ]
    },

    "Chemical Engineering": {
      2: [
        {
          id: 'chem-thermo',
          name: 'Chemical Engineering Thermodynamics Lab',
          description: 'Phase equilibrium, thermodynamic properties',
          category: 'Thermodynamics',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🌡️'
        },
        {
          id: 'chem-balance',
          name: 'Material & Energy Balance Lab',
          description: 'Process calculations, mass balances',
          category: 'Process',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '⚖️'
        }
      ],
      3: [
        {
          id: 'chem-fluid',
          name: 'Fluid Flow Operations Lab',
          description: 'Pumps, flow measurement, pipe networks',
          category: 'Fluids',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '💧'
        },
        {
          id: 'chem-heat',
          name: 'Heat Transfer Lab',
          description: 'Heat exchangers, thermal operations',
          category: 'Thermal',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🔥'
        },
        {
          id: 'chem-mass',
          name: 'Mass Transfer Lab',
          description: 'Distillation, absorption, extraction',
          category: 'Mass Transfer',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '⚗️'
        },
        {
          id: 'chem-reaction',
          name: 'Chemical Reaction Engineering Lab',
          description: 'Reactor design, kinetics',
          category: 'Reaction',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🧪'
        }
      ],
      4: [
        {
          id: 'chem-control',
          name: 'Process Control Lab',
          description: 'Controllers, automation, instrumentation',
          category: 'Control',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🎛️'
        },
        {
          id: 'chem-simulation',
          name: 'Process Simulation Lab',
          description: 'Aspen HYSYS, simulation software',
          category: 'Simulation',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💻'
        },
        {
          id: 'chem-polymer',
          name: 'Polymer / Petrochemical Lab',
          description: 'Polymer synthesis, petrochemical processes',
          category: 'Polymers',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🧬'
        },
        {
          id: 'chem-project',
          name: 'Project Lab',
          description: 'Major chemical engineering project',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🏭'
        }
      ]
    },

    "Biotechnology": {
      1: [
        {
          id: 'biotech-chem',
          name: 'Engineering / Applied Chemistry Lab',
          description: 'Basic chemistry principles for biotechnology',
          category: 'Chemistry',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🧪'
        },
        {
          id: 'biotech-physics',
          name: 'Engineering / Applied Physics Lab',
          description: 'Physics fundamentals for biotech applications',
          category: 'Physics',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '⚛️'
        },
        {
          id: 'biotech-elec',
          name: 'Basic Electrical / Electronics Lab',
          description: 'Instrumentation electronics basics',
          category: 'Electronics',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚡'
        },
        {
          id: 'biotech-comp',
          name: 'Programming / Computational Lab',
          description: 'C / Python / MATLAB for biological data',
          category: 'Computing',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💻'
        },
        {
          id: 'biotech-cell1',
          name: 'Cell Biology Lab',
          description: 'Introduction to cell structure and function',
          category: 'Biology',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🔬'
        },
        {
          id: 'biotech-biochem1',
          name: 'Biochemistry Lab – I',
          description: 'Biomolecules, enzymes, metabolism basics',
          category: 'Biochemistry',
          estimatedTime: '3 hours',
          difficulty: 'Beginner',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🧬'
        }
      ],
      2: [
        {
          id: 'biotech-biochem2',
          name: 'Biochemistry Lab – II',
          description: 'Advanced biochemical techniques',
          category: 'Biochemistry',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Biochemistry Lab – I'],
          thumbnail: '🧬'
        },
        {
          id: 'biotech-micro1',
          name: 'Microbiology Lab – I',
          description: 'Bacterial culture, staining, identification',
          category: 'Microbiology',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🦠'
        },
        {
          id: 'biotech-cell2',
          name: 'Cell Biology Lab – II',
          description: 'Cell culture techniques, microscopy',
          category: 'Biology',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Cell Biology Lab'],
          thumbnail: '🔬'
        },
        {
          id: 'biotech-analytical',
          name: 'Analytical Techniques Lab',
          description: 'Spectrophotometry, chromatography, electrophoresis',
          category: 'Analytical',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '📊'
        },
        {
          id: 'biotech-instrum',
          name: 'Instrumentation / Measurements Lab',
          description: 'Biotech instruments, calibration, measurements',
          category: 'Instrumentation',
          estimatedTime: '3 hours',
          difficulty: 'Intermediate',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '🔧'
        }
      ],
      3: [
        {
          id: 'biotech-micro2',
          name: 'Microbiology Lab – II',
          description: 'Microbial genetics, pathogenic microbes',
          category: 'Microbiology',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: ['Microbiology Lab – I'],
          thumbnail: '🦠'
        },
        {
          id: 'biotech-molbio1',
          name: 'Molecular Biology Lab – I',
          description: 'DNA extraction, PCR, gel electrophoresis',
          category: 'Molecular Biology',
          estimatedTime: '4 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '🧬'
        },
        {
          id: 'biotech-geneng1',
          name: 'Genetic Engineering Lab – I',
          description: 'Restriction digestion, cloning, transformation',
          category: 'Genetic Engineering',
          estimatedTime: '4 hours',
          difficulty: 'Advanced',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '🔬'
        },
        {
          id: 'biotech-immuno',
          name: 'Immunology Lab',
          description: 'Antigen-antibody reactions, immunoassays',
          category: 'Immunology',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '💉'
        },
        {
          id: 'biotech-enzyme',
          name: 'Enzyme Technology Lab',
          description: 'Enzyme kinetics, immobilization, applications',
          category: 'Enzymology',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Biochemistry Lab – II'],
          thumbnail: '⚗️'
        },
        {
          id: 'biotech-bioinfo',
          name: 'Bioinformatics Lab',
          description: 'Sequence analysis, molecular modeling',
          category: 'Bioinformatics',
          estimatedTime: '3 hours',
          difficulty: 'Advanced',
          safetyLevel: 'Low Risk',
          prerequisites: [],
          thumbnail: '💻'
        }
      ],
      4: [
        {
          id: 'biotech-molbio2',
          name: 'Molecular Biology Lab – II',
          description: 'Advanced molecular techniques, sequencing',
          category: 'Molecular Biology',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Molecular Biology Lab – I'],
          thumbnail: '🧬'
        },
        {
          id: 'biotech-geneng2',
          name: 'Genetic Engineering Lab – II',
          description: 'Advanced gene editing, CRISPR, expression',
          category: 'Genetic Engineering',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Genetic Engineering Lab – I'],
          thumbnail: '🔬'
        },
        {
          id: 'biotech-ferment',
          name: 'Fermentation Technology / Bioprocess Engineering Lab',
          description: 'Bioreactor operation, fermentation processes',
          category: 'Bioprocess',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: ['Microbiology Lab – II'],
          thumbnail: '🏭'
        },
        {
          id: 'biotech-culture',
          name: 'Animal Cell Culture / Plant Tissue Culture Lab',
          description: 'Mammalian cell culture, plant regeneration',
          category: 'Cell Culture',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: ['Cell Biology Lab – II'],
          thumbnail: '🧫'
        },
        {
          id: 'biotech-downstream',
          name: 'Downstream Processing Lab',
          description: 'Purification, separation, product recovery',
          category: 'Bioprocess',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '⚗️'
        },
        {
          id: 'biotech-biopharma',
          name: 'Biopharmaceutical Technology Lab',
          description: 'Vaccine production, therapeutic proteins',
          category: 'Biopharmaceutical',
          estimatedTime: '4 hours',
          difficulty: 'Expert',
          safetyLevel: 'High Risk',
          prerequisites: [],
          thumbnail: '💊'
        },
        {
          id: 'biotech-qc',
          name: 'Quality Control & Validation Lab',
          description: 'GMP, quality assurance, validation protocols',
          category: 'Quality Control',
          estimatedTime: '3 hours',
          difficulty: 'Expert',
          safetyLevel: 'Medium Risk',
          prerequisites: [],
          thumbnail: '✅'
        },
        {
          id: 'biotech-project',
          name: 'Project / Research Lab',
          description: 'Independent research project in biotechnology',
          category: 'Research',
          estimatedTime: '6 hours',
          difficulty: 'Expert',
          safetyLevel: 'Varies',
          prerequisites: [],
          thumbnail: '🔬'
        }
      ]
    }
  }
};

// Helper function to get labs for a specific user profile
export const getLabsForUser = (course, branch, year) => {
  if (!course || !year) return [];
  
  // For B.Pharm, branch is always "N/A"
  const actualBranch = course === "B.PHARM" ? "N/A" : branch;
  
  // Handle B.Tech Common First Year
  if (course === "B.TECH" && year === 1) {
    return labsDatabase["B.TECH"]["Common First Year"][1] || [];
  }
  
  // Get labs for specific course, branch, and year
  try {
    return labsDatabase[course]?.[actualBranch]?.[year] || [];
  } catch (error) {
    console.error('Error fetching labs:', error);
    return [];
  }
};

// Get all available branches for a course
export const getBranchesForCourse = (course) => {
  if (course === "B.PHARM") {
    return [];
  }
  
  if (course === "B.TECH") {
    return [
      "Common First Year",
      "Computer Science / IT",
      "Mechanical Engineering",
      "Electrical Engineering",
      "Electronics & Communication (ECE)",
      "Civil Engineering",
      "Chemical Engineering",
      "Biotechnology"
    ];
  }
  
  return [];
};
