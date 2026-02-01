import { 
  User, 
  DailyTracking, 
  MedicalData, 
  Recipe, 
  ChatMessage, 
  ChatRoom, 
  Reminder, 
  SymptomInfo, 
  Exercise 
} from '../types';

// Mock user data
export const mockUser: User = {
  id: 'user_001',
  name: 'Ioana Istrate',
  age: 34,
  sex: 'female',
  weight: 68,
  diagnosisDate: '2022-03-15',
  currentMedication: 'Levothyroxine 75mcg',
  treatingPhysician: 'Dr. Popescu Maria',
  createdAt: '2024-01-15T10:00:00Z'
};

// Mock daily tracking data (last 30 days)
export const mockDailyTracking: DailyTracking[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  
  return {
    id: `tracking_${i}`,
    date: date.toISOString().split('T')[0],
    medicationTaken: Math.random() > 0.1, // 90% adherence
    sleepHours: 6 + Math.random() * 3, // 6-9 hours
    physicalActivityMinutes: Math.floor(Math.random() * 60), // 0-60 minutes
    dietType: ['anti-inflammatory', 'mediterranean', 'regular'][Math.floor(Math.random() * 3)],
    problematicFoods: Math.random() > 0.7 ? ['gluten'] : [],
    // energyLevel: Math.floor(Math.random() * 10) + 3,
    energyLevel: 9.1,
    stressLevel: Math.floor(Math.random() * 10) + 1,
    notes: i % 5 === 0 ? 'Feeling better today' : undefined
  };
});

// Mock medical data
export const mockMedicalData: MedicalData[] = [
  {
    id: 'med_001',
    date: '2024-01-15',
    tsh: 4.2,
    ft4: 1.1,
    ft3: 2.8,
    notes: 'Baseline measurement'
  },
  {
    id: 'med_002',
    date: '2023-10-15',
    tsh: 6.8,
    ft4: 0.9,
    ft3: 2.3,
    notes: 'Before medication adjustment'
  },
  {
    id: 'med_003',
    date: '2023-07-15',
    tsh: 8.1,
    ft4: 0.8,
    ft3: 2.1,
    notes: 'Initial diagnosis'
  }
];

// Mock recipes
export const mockRecipes: Recipe[] = [
  {
    id: 'recipe_001',
    title: 'Pui cu Turmeric Anti-inflamator',
    description: 'O mâncare caldă și vindecătoare, bogată în condimente anti-inflamatorii',
    ingredients: [
      '4 pulpe de pui',
      '2 lingurite turmeric',
      '1 lingurita ghimbir',
      '2 catei de usturoi',
      '1 cană lapte de cocos',
      'Ierburi aromate proaspete'
    ],
    instructions: [
      'Condimentează puiul cu turmeric și sare',
      'Călește usturoiul și ghimbirul',
      'Adaugă puiul și rumenește-l',
      'Toarnă laptele de cocos și lasă să fiarbă 20 de minute',
      'Garnisește cu ierburi proaspete'
    ],
    tags: ['cină', 'anti-inflamator', 'proteine'],
    isAntiInflammatory: true,
    isLowGluten: true,
    isLowLactose: true,
    createdAt: '2024-01-10T12:00:00Z'
  },
  {
    id: 'recipe_002',
    title: 'Supă Vindecătoare de Oase',
    description: 'Supă bogată în nutrienți pentru susținerea sănătății intestinale',
    ingredients: [
      '1 kg oase de la animale crescute în pășune',
      '2 linguri oțet de mere',
      '1 ceapă',
      '2 morcovi',
      '2 tulpini țelină',
      'Ierburi aromate proaspete'
    ],
    instructions: [
      'Prăjește oasele la 200°C timp de 30 de minute',
      'Pune-le în oala cu fierbere lentă cu legumele',
      'Adaugă oțetul și lasă să stea 30 de minute',
      'Acoperă cu apă și gătește 24 de ore',
      'Strecoară și condimentează după gust'
    ],
    tags: ['supă', 'vindecătoare', 'sănătate-intestinală'],
    isAntiInflammatory: true,
    isLowGluten: true,
    isLowLactose: true,
    createdAt: '2024-01-08T14:00:00Z'
  },
  {
    id: 'recipe_003',
    title: 'Salată de Alge Marine pentru Tiroidă',
    description: 'Salată bogată în iod pentru susținerea funcției tiroidiene',
    ingredients: [
      '1 cană alge wakame',
      '2 castraveți',
      '1 avocado',
      '2 linguri ulei de susan',
      '1 lingură oțet de orez',
      'Semințe de susan'
    ],
    instructions: [
      'Înmoaie algele wakame în apă timp de 10 minute',
      'Taie castraveții și avocado în felii',
      'Amestecă cu algele scurse',
      'Bate uleiul cu oțetul',
      'Amestecă salata cu dressingul și semințele'
    ],
    tags: ['salată', 'iod', 'susținere-tiroidă'],
    isAntiInflammatory: true,
    isLowGluten: true,
    isLowLactose: true,
    createdAt: '2024-01-05T16:00:00Z'
  }
];

// Mock chat rooms
export const mockChatRooms: ChatRoom[] = [
  {
    id: 'room_general',
    name: 'General Support',
    description: 'Share your journey and connect with others',
    category: 'general',
    messageCount: 156
  },
  {
    id: 'room_symptoms',
    name: 'Symptom Management',
    description: 'Discuss specific symptoms and coping strategies',
    category: 'symptoms',
    messageCount: 89
  },
  {
    id: 'room_lifestyle',
    name: 'Lifestyle & Nutrition',
    description: 'Share tips for diet, exercise, and daily living',
    category: 'lifestyle',
    messageCount: 203
  },
  {
    id: 'room_appointments',
    name: 'Medical Appointments',
    description: 'Prepare for and discuss doctor visits',
    category: 'appointments',
    messageCount: 67
  }
];

// Mock chat messages
export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg_001',
    roomId: 'room_general',
    userId: 'user_002',
    username: 'MichelleK',
    message: 'Just wanted to share that I\'m feeling much better after 6 months on medication. There is hope!',
    timestamp: '2024-01-29T10:30:00Z',
    reactions: { understand: 12, beenThere: 8 },
    tags: ['hope', 'medication'],
    isAnonymous: false
  },
  {
    id: 'msg_002',
    roomId: 'room_symptoms',
    userId: 'user_003',
    username: 'Anonymous',
    message: 'Does anyone else experience brain fog that comes and goes? Some days I feel sharp, others I can barely think.',
    timestamp: '2024-01-29T09:15:00Z',
    reactions: { understand: 15, beenThere: 22 },
    tags: ['brain-fog', 'cognitive'],
    isAnonymous: true
  },
  {
    id: 'msg_003',
    roomId: 'room_lifestyle',
    userId: 'user_004',
    username: 'HealthyLiving23',
    message: 'I\'ve found that gentle yoga in the morning really helps with my energy levels throughout the day.',
    timestamp: '2024-01-29T08:45:00Z',
    reactions: { understand: 9, beenThere: 6 },
    tags: ['yoga', 'energy', 'morning-routine'],
    isAnonymous: false
  }
];

// Mock reminders
export const mockReminders: Reminder[] = [
  {
    id: 'reminder_001',
    type: 'medication',
    title: 'Take Levothyroxine',
    description: 'Take your morning thyroid medication on empty stomach',
    time: '07:00',
    isActive: true,
    frequency: 'daily'
  },
  {
    id: 'reminder_002',
    type: 'sleep',
    title: 'Sleep Routine',
    description: 'Start your 15-minute bedtime routine',
    time: '21:30',
    isActive: true,
    frequency: 'daily'
  },
  {
    id: 'reminder_003',
    type: 'appointment',
    title: 'Programare endocrinolog',
    description: 'Quarterly check-up with Dr. Popescu',
    time: '14:00',
    isActive: true,
    frequency: 'once'
  }
];

// Mock symptom information
export const mockSymptoms: SymptomInfo[] = [
  {
    id: 'symptom_001',
    name: 'Fatigue',
    category: 'physical',
    description: 'Persistent tiredness and lack of energy, often the most common symptom of Hashimoto\'s.',
    managementTips: [
      'Prioritize 7-9 hours of quality sleep',
      'Take short power naps (15-20 minutes) if needed',
      'Pace activities throughout the day',
      'Consider gentle exercise like walking'
    ]
  },
  {
    id: 'symptom_002',
    name: 'Brain Fog',
    category: 'cognitive',
    description: 'Difficulty concentrating, memory problems, and mental cloudiness.',
    managementTips: [
      'Use lists and reminders for important tasks',
      'Break complex tasks into smaller steps',
      'Practice mindfulness and meditation',
      'Ensure adequate sleep and nutrition'
    ]
  },
  {
    id: 'symptom_003',
    name: 'Weight Gain',
    category: 'physical',
    description: 'Unexplained weight gain due to slowed metabolism.',
    managementTips: [
      'Focus on anti-inflammatory foods',
      'Eat regular, balanced meals',
      'Stay hydrated throughout the day',
      'Engage in gentle, consistent exercise'
    ]
  },
  {
    id: 'symptom_004',
    name: 'Anxiety',
    category: 'emotional',
    description: 'Feelings of worry, nervousness, or unease about the condition and symptoms.',
    managementTips: [
      'Practice deep breathing exercises',
      'Try progressive muscle relaxation',
      'Connect with support groups',
      'Consider professional counseling if needed'
    ]
  }
];

// Mock exercises
export const mockExercises: Exercise[] = [
  {
    id: 'exercise_001',
    name: 'Respirația 4-1-4-1',
    type: 'breathing',
    duration: 2,
    description: 'O tehnică de respirație calmantă pentru reducerea stresului și anxietății',
    instructions: [
      'Stai confortabil cu spatele drept',
      'Inspiră lent pe nas timp de 4 secunde',
      'Ține respirația 1 secundă',
      'Expiră lent pe gură timp de 4 secunde',
      'Ține gol 1 secundă',
      'Repetă timp de 2 minute'
    ]
  },
  {
    id: 'exercise_002',
    name: 'Ancorarea 5-4-3-2-1',
    type: 'grounding',
    duration: 3,
    description: 'O tehnică de mindfulness pentru a te ancora în momentul prezent',
    instructions: [
      'Numește 5 lucruri pe care le poți vedea în jurul tău',
      'Numește 4 lucruri pe care le poți atinge',
      'Numește 3 lucruri pe care le poți auzi',
      'Numește 2 lucruri pe care le poți mirosi',
      'Numește 1 lucru pe care îl poți gusta',
      'Fă trei respirații profunde'
    ]
  },
  {
    id: 'exercise_003',
    name: 'Întinderi Blânde pe Scaun',
    type: 'movement',
    duration: 15,
    description: 'Rutină de stretching cu impact redus care poate fi făcută de pe scaun',
    instructions: [
      'Rotiri de gât: Rotește încet capul în cercuri',
      'Ridicări de umeri: Ridică umerii la urechi, ține, eliberează',
      'Cercuri cu brațele: Întinde brațele și fă cercuri mici',
      'Rotiri ale coloanei: Rotește torsul la stânga și la dreapta',
      'Rotiri de glezne: Ridică picioarele și rotește gleznele',
      'Respirație profundă pentru finalizare'
    ]
  },
  {
    id: 'exercise_004',
    name: 'Relaxarea Musculară Progresivă',
    type: 'relaxation',
    duration: 10,
    description: 'Încordarea și relaxarea sistematică a grupurilor musculare',
    instructions: [
      'Începe cu degetele de la picioare, încordează timp de 5 secunde',
      'Eliberează și observă relaxarea',
      'Treci la gambe, repetă',
      'Continuă cu coapsele, abdomenul, brațele',
      'Termină cu umerii, gâtul și fața',
      'Stai nemișcat și bucură-te de relaxarea întregului corp'
    ]
  }
];

// Normal ranges for medical values
export const medicalNormalRanges = {
  tsh: { min: 0.4, max: 4.0 }, // mIU/L
  ft4: { min: 0.8, max: 1.8 }, // ng/dL
  ft3: { min: 2.3, max: 4.2 }  // pg/mL
};