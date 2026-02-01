export type Language = 'en' | 'ro' | 'th';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export interface TranslationKeys {
  // App
  app: {
    name: string;
    shortName: string;
  };
  
  // Navigation
  nav: {
    diseaseInfo: string;
    dailyTips: string;
    tracking: string;
    community: string;
  };
  
  // Common
  common: {
    loading: string;
    save: string;
    cancel: string;
    close: string;
    edit: string;
    delete: string;
    add: string;
    export: string;
    profile: string;
    settings: string;
    back: string;
    next: string;
    previous: string;
    submit: string;
    reset: string;
    start: string;
    pause: string;
    stop: string;
    continue: string;
    finish: string;
    yes: string;
    no: string;
    optional: string;
    required: string;
  };
  
  // Disease Info Page
  diseaseInfo: {
    title: string;
    subtitle: string;
    whoIsHashimoto: string;
    howManifests: string;
    whatLikes: string;
    readyToTakeControl: string;
    readyToTakeControlDescription: string;
    exploreDaily: string;
    startTracking: string;
  };
  
  // Daily Tips Page
  dailyTips: {
    title: string;
    subtitle: string;
    stressManagement: {
      title: string;
      description: string;
      relaxationTechniques: string;
      timeManagement: string;
      socialSupport: string;
      antiStressActivities: string;
    };
    sleepHygiene: {
      title: string;
      description: string;
      bedtimeRoutine: string;
      disconnect: string;
      relaxBody: string;
      calmMind: string;
      sleepEnvironment: string;
      healthyHabits: string;
    };
    regularMovement: {
      title: string;
      description: string;
      beginners: string;
      adults: string;
      seniors: string;
      importantPrinciples: string;
    };
    balancedDiet: {
      title: string;
      description: string;
      recommendedFoods: string;
      foodsToLimit: string;
      balancedMealIdeas: string;
      breakfast: string;
      lunch: string;
      dinner: string;
      simpleRecipes: string;
    };
    meaningfulActivities: {
      title: string;
      description: string;
      creativeHobbies: string;
      socialActivities: string;
      natureActivities: string;
      personalDevelopment: string;
      findingRightActivity: string;
    };
    breathingExercises: {
      title: string;
      startExercise: string;
    };
    common: {
      minutes: string;
      viewRecipe: string;
      instructions: string;
      progress: string;
      start: string;
      pause: string;
      reset: string;
    };
  };
  
  // Tracking Page
  tracking: {
    title: string;
    subtitle: string;
    
    // Personal Data Section
    personalData: {
      title: string;
      userProfile: string;
      profileHeader: string;
      personalInfo: string;
    };
    
    // Daily Routines Section
    dailyRoutines: {
      title: string;
      sleep: {
        title: string;
        dailyInput: string;
        sleepChart: string;
        optimalRange: string;
      };
      medication: {
        title: string;
        confirmation: string;
        medicationChart: string;
        timeAlerts: string;
      };
      physicalActivity: {
        title: string;
        activeDays: string;
        activityChart: string;
        missingReminder: string;
      };
      nutrition: {
        title: string;
        dailyMeals: string;
        nutritionCard: string;
        dietType: string;
        intolerances: string;
      };
      stress: {
        title: string;
        score: string;
        stressChart: string;
        highAlert: string;
      };
      energy: {
        title: string;
        score: string;
        energyChart: string;
      };
    };
    
    // Medical Data Section
    medicalData: {
      title: string;
      hormonalAnalysis: {
        title: string;
        evolutionChart: string;
      };
      antibodies: {
        title: string;
        antibodyChart: string;
      };
      thyroidUltrasound: {
        title: string;
        recommendations: string;
      };
      doctorVisit: {
        title: string;
        reminder: string;
        recommendations: string;
      };
    };
    
    // Legacy fields for compatibility
    medicationAdherence: string;
    avgSleep: string;
    avgEnergyLevel: string;
    daysTracked: string;
    medicalDataTrends: string;
    dailyTracking: string;
    addEntry: string;
    addMedicalData: string;
    addFirstEntry: string;
    noDataAvailable: string;
    // Form fields
    date: string;
    medicationTaken: string;
    sleepHours: string;
    physicalActivity: string;
    dietType: string;
    energyLevel: string;
    stressLevel: string;
    notes: string;
    testDate: string;
    normalRange: string;
    // User profile
    name: string;
    age: string;
    sex: string;
    weight: string;
    diagnosisDate: string;
    currentMedication: string;
    treatingPhysician: string;
    
    // Additional localization keys
    years: string;
    averageLast7Days: string;
    adherenceLast30Days: string;
    status: string;
    excellent: string;
    needsAttention: string;
    setMedicationAlarm: string;
    dailyAverage: string;
    activeDays7Days: string;
    missingActivity3Days: string;
    noData: string;
    mealMonitoring: string;
    breakfast: string;
    lunch: string;
    dinner: string;
    averageStressLevel: string;
    highStressLevel: string;
    averageEnergyLevel: string;
    goodLevel: string;
    moderateLevel: string;
    lowLevel: string;
    completeProfileToStart: string;
    completeProfile: string;
    addAnalyses: string;
    antiTPO: string;
    antiTG: string;
    lastMeasurement: string;
    normal: string;
    lastUltrasound: string;
    thyroidDescription: string;
    nextAppointment: string;
    inTwoWeeks: string;
    doctor: string;
    routineCheckup: string;
    bringSymptomJournal: string;
    currentMedicationsList: string;
    doseAdjustmentQuestions: string;
    scheduleConsultation: string;
    antiInflammatory: string;
    mediterranean: string;
    regular: string;
    other: string;
    additionalNotesPlaceholder: string;
    minNormal: string;
    maxNormal: string;
  };
  
  // Social Page
  social: {
    title: string;
    subtitle: string;
    
    // Accordion sections
    generalChat: {
      title: string;
      description: string;
      openChat: string;
    };
    symptomsChat: {
      title: string;
      description: string;
      openChat: string;
    };
    lifestyleChat: {
      title: string;
      description: string;
      openChat: string;
    };
    consultationsChat: {
      title: string;
      description: string;
      openChat: string;
    };
    
    // Legacy fields for compatibility
    discussionRooms: string;
    communityGuidelines: string;
    newMessage: string;
    anonymousPosting: string;
    yourMessage: string;
    tags: string;
    selected: string;
    postMessage: string;
    selectRoom: string;
    startConversation: string;
    noMessages: string;
    messages: string;
    anonymous: string;
    iUnderstand: string;
    iveBeenThere: string;
    // Room descriptions
    generalSupport: string;
    symptomManagement: string;
    lifestyleNutrition: string;
    medicalAppointments: string;
    activeMembers: string;
  };
  
  // Language selector
  language: {
    selectLanguage: string;
    suggestNewLanguage: string;
    currentLanguage: string;
  };
}