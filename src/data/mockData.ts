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
  name: 'Sarah Johnson',
  age: 34,
  sex: 'female',
  weight: 68,
  diagnosisDate: '2022-03-15',
  currentMedication: 'Levothyroxine 75mcg',
  treatingPhysician: 'Dr. Emily Chen',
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
    title: 'Anti-Inflammatory Turmeric Chicken',
    description: 'A warming, healing dish rich in anti-inflammatory spices',
    ingredients: [
      '4 chicken thighs',
      '2 tsp turmeric',
      '1 tsp ginger',
      '2 cloves garlic',
      '1 cup coconut milk',
      'Fresh herbs'
    ],
    instructions: [
      'Season chicken with turmeric and salt',
      'Sauté garlic and ginger',
      'Add chicken and brown',
      'Pour in coconut milk and simmer 20 minutes',
      'Garnish with fresh herbs'
    ],
    tags: ['dinner', 'anti-inflammatory', 'protein'],
    isAntiInflammatory: true,
    isLowGluten: true,
    isLowLactose: true,
    createdAt: '2024-01-10T12:00:00Z'
  },
  {
    id: 'recipe_002',
    title: 'Healing Bone Broth',
    description: 'Nutrient-dense broth to support gut health',
    ingredients: [
      '2 lbs grass-fed bones',
      '2 tbsp apple cider vinegar',
      '1 onion',
      '2 carrots',
      '2 celery stalks',
      'Fresh herbs'
    ],
    instructions: [
      'Roast bones at 400°F for 30 minutes',
      'Place in slow cooker with vegetables',
      'Add vinegar and let sit 30 minutes',
      'Cover with water and cook 24 hours',
      'Strain and season to taste'
    ],
    tags: ['soup', 'healing', 'gut-health'],
    isAntiInflammatory: true,
    isLowGluten: true,
    isLowLactose: true,
    createdAt: '2024-01-08T14:00:00Z'
  },
  {
    id: 'recipe_003',
    title: 'Thyroid-Supporting Seaweed Salad',
    description: 'Iodine-rich salad to support thyroid function',
    ingredients: [
      '1 cup wakame seaweed',
      '2 cucumbers',
      '1 avocado',
      '2 tbsp sesame oil',
      '1 tbsp rice vinegar',
      'Sesame seeds'
    ],
    instructions: [
      'Soak wakame in water for 10 minutes',
      'Slice cucumbers and avocado',
      'Combine with drained seaweed',
      'Whisk oil and vinegar',
      'Toss salad with dressing and seeds'
    ],
    tags: ['salad', 'iodine', 'thyroid-support'],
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
    title: 'Endocrinologist Appointment',
    description: 'Quarterly check-up with Dr. Chen',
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
    name: '4-1-4-1 Breathing',
    type: 'breathing',
    duration: 2,
    description: 'A calming breathing technique to reduce stress and anxiety',
    instructions: [
      'Sit comfortably with your back straight',
      'Inhale slowly through your nose for 4 counts',
      'Hold your breath for 1 count',
      'Exhale slowly through your mouth for 4 counts',
      'Hold empty for 1 count',
      'Repeat for 2 minutes'
    ]
  },
  {
    id: 'exercise_002',
    name: '5-4-3-2-1 Grounding',
    type: 'grounding',
    duration: 3,
    description: 'A mindfulness technique to anchor yourself in the present moment',
    instructions: [
      'Name 5 things you can see around you',
      'Name 4 things you can touch',
      'Name 3 things you can hear',
      'Name 2 things you can smell',
      'Name 1 thing you can taste',
      'Take three deep breaths'
    ]
  },
  {
    id: 'exercise_003',
    name: 'Gentle Chair Stretches',
    type: 'movement',
    duration: 15,
    description: 'Low-impact stretching routine that can be done from a chair',
    instructions: [
      'Neck rolls: Slowly roll your head in circles',
      'Shoulder shrugs: Lift shoulders to ears, hold, release',
      'Arm circles: Extend arms and make small circles',
      'Seated spinal twist: Rotate torso left and right',
      'Ankle rolls: Lift feet and rotate ankles',
      'Deep breathing to finish'
    ]
  },
  {
    id: 'exercise_004',
    name: 'Progressive Muscle Relaxation',
    type: 'relaxation',
    duration: 10,
    description: 'Systematic tensing and relaxing of muscle groups',
    instructions: [
      'Start with your toes, tense for 5 seconds',
      'Release and notice the relaxation',
      'Move up to your calves, repeat',
      'Continue with thighs, abdomen, arms',
      'Finish with shoulders, neck, and face',
      'Lie still and enjoy the full-body relaxation'
    ]
  }
];

// Normal ranges for medical values
export const medicalNormalRanges = {
  tsh: { min: 0.4, max: 4.0 }, // mIU/L
  ft4: { min: 0.8, max: 1.8 }, // ng/dL
  ft3: { min: 2.3, max: 4.2 }  // pg/mL
};