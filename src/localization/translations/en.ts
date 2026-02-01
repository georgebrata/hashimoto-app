import { TranslationKeys } from '../../types/localization';

export const en: TranslationKeys = {
  app: {
    name: "A Better Life with Hashimoto",
    shortName: "Hashimoto Helper"
  },
  
  nav: {
    diseaseInfo: "Mr. Hashimoto",
    dailyTips: "Daily Tips",
    tracking: "My Data",
    community: "Chat"
  },
  
  common: {
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    edit: "Edit",
    delete: "Delete",
    add: "Add",
    export: "Export",
    profile: "Profile",
    settings: "Settings",
    back: "Back",
    next: "Next",
    previous: "Previous",
    submit: "Submit",
    reset: "Reset",
    start: "Start",
    pause: "Pause",
    stop: "Stop",
    continue: "Continue",
    finish: "Finish",
    yes: "Yes",
    no: "No",
    optional: "optional",
    required: "required"
  },
  
  diseaseInfo: {
    title: "Mr. Hashimoto",
    subtitle: "Understanding Mr. Hashimoto condition: A comprehensive guide to Hashimoto's thyroiditis, presented in a friendly, approachable way to reduce anxiety and empower your journey.",
    whoIsHashimoto: "Who is Mr. Hashimoto?",
    howManifests: "How does Mr. Hashimoto manifest?",
    whatLikes: "What does Mr. Hashimoto like?",
    readyToTakeControl: "Ready to Take Control?",
    readyToTakeControlDescription: "Explore our daily tips and tracking tools to start managing your symptoms effectively.",
    exploreDaily: "Explore Daily Tips",
    startTracking: "Start Tracking"
  },
  
  dailyTips: {
    title: "Daily Tips For You",
    subtitle: "Practical ideas to improve your quality of life with Hashimoto's condition.",
    stressManagement: {
      title: "Stress Management Tips",
      description: "Stress can worsen Hashimoto symptoms by triggering inflammation and disrupting hormonal balance. Here are some effective strategies for managing daily stress:",
      relaxationTechniques: "Relaxation Techniques",
      timeManagement: "Time Management",
      socialSupport: "Social Support",
      antiStressActivities: "Anti-Stress Activities"
    },
    sleepHygiene: {
      title: "Sleep Hygiene Tips",
      description: "Quality sleep is essential for body regeneration and thyroid hormone balance. People with Hashimoto often have sleep problems, but these strategies can help:",
      bedtimeRoutine: "Bedtime Routine (15 minutes)",
      disconnect: "Disconnect (5 min)",
      relaxBody: "Relax Body (5 min)",
      calmMind: "Calm Mind (5 min)",
      sleepEnvironment: "Sleep Environment",
      healthyHabits: "Healthy Habits"
    },
    regularMovement: {
      title: "Regular Movement Tips",
      description: "Regular exercise can improve energy, mood, and thyroid function. The key is to start slowly and listen to your body. Here are tips for all ages:",
      beginners: "For Beginners (20-40 years)",
      adults: "For Adults (40-60 years)",
      seniors: "For Seniors (60+ years)",
      importantPrinciples: "Important Principles"
    },
    balancedDiet: {
      title: "Balanced Diet Tips",
      description: "A balanced diet can support thyroid function and reduce inflammation. Here are the principles of a Hashimoto-friendly diet:",
      recommendedFoods: "Recommended Foods",
      foodsToLimit: "Foods to Limit",
      balancedMealIdeas: "Balanced Meal Ideas",
      breakfast: "Breakfast",
      lunch: "Lunch",
      dinner: "Dinner",
      simpleRecipes: "Simple and Healthy Recipes"
    },
    meaningfulActivities: {
      title: "Meaningful Activities Tips",
      description: "Meaningful activities can improve mood, provide purpose in life, and reduce stress. Finding a hobby or activity that brings you joy is essential for overall well-being:",
      creativeHobbies: "Creative Hobbies",
      socialActivities: "Social Activities",
      natureActivities: "Nature Activities",
      personalDevelopment: "Personal Development",
      findingRightActivity: "How to Find the Right Activity"
    },
    breathingExercises: {
      title: "Breathing Exercises",
      startExercise: "Start Exercise"
    },
    common: {
      minutes: "minutes",
      viewRecipe: "View Recipe",
      instructions: "Instructions",
      progress: "Progress",
      start: "Start",
      pause: "Pause",
      reset: "Reset"
    }
  },
  
  tracking: {
    title: "Graphics & Monitoring",
    subtitle: "Track your progress and visualize your health journey",
    
    // Personal Data Section
    personalData: {
      title: "Personal Data",
      userProfile: "User Profile",
      profileHeader: "Profile Header",
      personalInfo: "Personal Information"
    },
    
    // Daily Routines Section
    dailyRoutines: {
      title: "Daily Routines",
      sleep: {
        title: "Sleep Hours",
        dailyInput: "Daily Input",
        sleepChart: "Sleep Chart",
        optimalRange: "Optimal Range"
      },
      medication: {
        title: "Medication Administration",
        confirmation: "Administration Confirmation",
        medicationChart: "Medication Chart",
        timeAlerts: "Time / Alerts"
      },
      physicalActivity: {
        title: "Physical Activity",
        activeDays: "Days with Activity",
        activityChart: "Activity Chart",
        missingReminder: "Reminder if Missing"
      },
      nutrition: {
        title: "Nutrition",
        dailyMeals: "Daily Meal Lists",
        nutritionCard: "Nutrition Card",
        dietType: "Diet Type",
        intolerances: "Intolerances"
      },
      stress: {
        title: "Stress Level",
        score: "Score (1-10)",
        stressChart: "Stress Chart",
        highAlert: "Red Highlight if High"
      },
      energy: {
        title: "Energy Level",
        score: "Score (1-10)",
        energyChart: "Energy Chart"
      }
    },
    
    // Medical Data Section
    medicalData: {
      title: "Medical Data",
      hormonalAnalysis: {
        title: "Hormonal Analysis",
        evolutionChart: "Evolution Chart"
      },
      antibodies: {
        title: "Antibodies",
        antibodyChart: "Antibody Chart"
      },
      thyroidUltrasound: {
        title: "Thyroid Ultrasound",
        recommendations: "Recommendations"
      },
      doctorVisit: {
        title: "Doctor Visit",
        reminder: "Reminder",
        recommendations: "Recommendations"
      }
    },
    
    // Legacy fields for compatibility
    medicationAdherence: "Medication Adherence",
    avgSleep: "Avg Sleep",
    avgEnergyLevel: "Avg Energy Level",
    daysTracked: "Days Tracked",
    medicalDataTrends: "Medical Data Trends",
    dailyTracking: "Daily Tracking",
    addEntry: "Add Entry",
    addMedicalData: "Add Medical Data",
    addFirstEntry: "Add First Entry",
    noDataAvailable: "No medical data available yet",
    date: "Date",
    medicationTaken: "Medication Taken",
    sleepHours: "Sleep Hours",
    physicalActivity: "Physical Activity (minutes)",
    dietType: "Diet Type",
    energyLevel: "Energy Level (1-5)",
    stressLevel: "Stress Level (1-5)",
    notes: "Notes",
    testDate: "Test Date",
    normalRange: "Normal range",
    name: "Name",
    age: "Age",
    sex: "Sex",
    weight: "Weight",
    diagnosisDate: "Diagnosis Date",
    currentMedication: "Current Medication",
    treatingPhysician: "Treating Physician",
    
    // Additional localization keys
    years: "years",
    averageLast7Days: "Average last 7 days",
    adherenceLast30Days: "Adherence last 30 days",
    status: "Status",
    excellent: "Excellent",
    needsAttention: "Needs attention",
    setMedicationAlarm: "Set a medication alarm",
    dailyAverage: "Daily average",
    activeDays7Days: "Active days (7 days)",
    missingActivity3Days: "Missing activity 3 days",
    noData: "No data",
    mealMonitoring: "Meal monitoring",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    averageStressLevel: "Average stress level",
    highStressLevel: "High stress level",
    averageEnergyLevel: "Average energy level",
    goodLevel: "Good level",
    moderateLevel: "Moderate level",
    lowLevel: "Low level",
    completeProfileToStart: "Complete your profile to start monitoring",
    completeProfile: "Complete Profile",
    addAnalyses: "Add Analyses",
    antiTPO: "Anti-TPO",
    antiTG: "Anti-TG",
    lastMeasurement: "Last measurement",
    normal: "Normal",
    lastUltrasound: "Last ultrasound",
    thyroidDescription: "Thyroid with low echogenicity, multiple nodules under 1cm",
    nextAppointment: "Next appointment",
    inTwoWeeks: "In 2 weeks",
    doctor: "Dr.",
    routineCheckup: "Routine checkup + hormonal analyses",
    bringSymptomJournal: "Bring symptom journal",
    currentMedicationsList: "Current medications list",
    doseAdjustmentQuestions: "Questions about dose adjustment",
    scheduleConsultation: "Schedule Consultation",
    antiInflammatory: "Anti-inflammatory",
    mediterranean: "Mediterranean",
    regular: "Regular",
    other: "Other",
    additionalNotesPlaceholder: "Any additional notes about this test",
    minNormal: "Min Normal",
    maxNormal: "Max Normal"
  },
  
  social: {
    title: "Chat",
    subtitle: "Connect with others through thematic discussions and shared experiences.",
    
    // Accordion sections
    generalChat: {
      title: "General Chat",
      description: "Share your personal journey and connect with others who understand what you're going through.",
      openChat: "Open Group Chat"
    },
    symptomsChat: {
      title: "Symptoms and Differentiation",
      description: "Discuss specific symptoms, how to recognize them, and share coping strategies.",
      openChat: "Open Thematic Chat"
    },
    lifestyleChat: {
      title: "Lifestyle and Practical Solutions",
      description: "Share tips for diet, exercise, daily routines, and practical life management.",
      openChat: "Open Thematic Chat"
    },
    consultationsChat: {
      title: "Preparation for Consultations",
      description: "Prepare for doctor visits, share experiences, and discuss medical appointments.",
      openChat: "Open Thematic Chat"
    },
    
    // Legacy fields for compatibility
    discussionRooms: "Discussion Rooms",
    communityGuidelines: "Community Guidelines",
    newMessage: "New Message",
    anonymousPosting: "Anonymous Posting",
    yourMessage: "Your Message",
    tags: "Tags",
    selected: "Selected",
    postMessage: "Post Message",
    selectRoom: "Select a Discussion Room",
    startConversation: "Start the conversation",
    noMessages: "No messages yet in this room",
    messages: "messages",
    anonymous: "Anonymous",
    iUnderstand: "I understand",
    iveBeenThere: "I've been there",
    generalSupport: "Share your journey and connect with others",
    symptomManagement: "Discuss specific symptoms and coping strategies",
    lifestyleNutrition: "Share tips for diet, exercise, and daily living",
    medicalAppointments: "Prepare for and discuss doctor visits",
    activeMembers: "active members"
  },
  
  language: {
    selectLanguage: "Select Language",
    suggestNewLanguage: "Suggest New Language",
    currentLanguage: "Current Language"
  }
};