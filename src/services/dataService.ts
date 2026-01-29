import { storage } from './storage';
import {
  mockUser,
  mockDailyTracking,
  mockMedicalData,
  mockRecipes,
  mockChatMessages,
  mockChatRooms,
  mockReminders,
  mockSymptoms,
  mockExercises
} from '../data/mockData';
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

/**
 * Data service that handles all data operations
 * Initializes with mock data if no data exists in storage
 */
class DataService {
  private initialized = false;

  /**
   * Initialize the data service with mock data if needed
   */
  async initialize(): Promise<void> {
    if (this.initialized) return;

    // Initialize with mock data if no data exists
    if (!storage.exists('user')) {
      storage.set('user', mockUser);
    }
    if (!storage.exists('dailyTracking')) {
      storage.set('dailyTracking', mockDailyTracking);
    }
    if (!storage.exists('medicalData')) {
      storage.set('medicalData', mockMedicalData);
    }
    if (!storage.exists('recipes')) {
      storage.set('recipes', mockRecipes);
    }
    if (!storage.exists('chatMessages')) {
      storage.set('chatMessages', mockChatMessages);
    }
    if (!storage.exists('chatRooms')) {
      storage.set('chatRooms', mockChatRooms);
    }
    if (!storage.exists('reminders')) {
      storage.set('reminders', mockReminders);
    }
    if (!storage.exists('symptoms')) {
      storage.set('symptoms', mockSymptoms);
    }
    if (!storage.exists('exercises')) {
      storage.set('exercises', mockExercises);
    }

    this.initialized = true;
  }

  // User operations
  getUser(): User | null {
    return storage.get<User>('user');
  }

  updateUser(user: Partial<User>): boolean {
    const currentUser = this.getUser();
    if (!currentUser) return false;
    
    const updatedUser = { ...currentUser, ...user };
    return storage.set('user', updatedUser);
  }

  // Daily tracking operations
  getDailyTracking(): DailyTracking[] {
    return storage.get<DailyTracking[]>('dailyTracking') || [];
  }

  addDailyTracking(tracking: Omit<DailyTracking, 'id'>): boolean {
    const allTracking = this.getDailyTracking();
    const newTracking: DailyTracking = {
      ...tracking,
      id: `tracking_${Date.now()}`
    };
    
    // Remove existing entry for the same date
    const filteredTracking = allTracking.filter(t => t.date !== tracking.date);
    filteredTracking.unshift(newTracking);
    
    return storage.set('dailyTracking', filteredTracking);
  }

  getDailyTrackingByDate(date: string): DailyTracking | null {
    const allTracking = this.getDailyTracking();
    return allTracking.find(t => t.date === date) || null;
  }

  // Medical data operations
  getMedicalData(): MedicalData[] {
    return storage.get<MedicalData[]>('medicalData') || [];
  }

  addMedicalData(data: Omit<MedicalData, 'id'>): boolean {
    const allData = this.getMedicalData();
    const newData: MedicalData = {
      ...data,
      id: `med_${Date.now()}`
    };
    
    allData.unshift(newData);
    return storage.set('medicalData', allData);
  }

  // Recipe operations
  getRecipes(): Recipe[] {
    return storage.get<Recipe[]>('recipes') || [];
  }

  addRecipe(recipe: Omit<Recipe, 'id' | 'createdAt'>): boolean {
    const allRecipes = this.getRecipes();
    const newRecipe: Recipe = {
      ...recipe,
      id: `recipe_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    allRecipes.unshift(newRecipe);
    return storage.set('recipes', allRecipes);
  }

  getRecipesByTag(tag: string): Recipe[] {
    const allRecipes = this.getRecipes();
    return allRecipes.filter(recipe => recipe.tags.includes(tag));
  }

  // Chat operations
  getChatRooms(): ChatRoom[] {
    return storage.get<ChatRoom[]>('chatRooms') || [];
  }

  getChatMessages(roomId: string): ChatMessage[] {
    const allMessages = storage.get<ChatMessage[]>('chatMessages') || [];
    return allMessages.filter(msg => msg.roomId === roomId);
  }

  addChatMessage(message: Omit<ChatMessage, 'id' | 'timestamp' | 'reactions'>): boolean {
    const allMessages = storage.get<ChatMessage[]>('chatMessages') || [];
    const newMessage: ChatMessage = {
      ...message,
      id: `msg_${Date.now()}`,
      timestamp: new Date().toISOString(),
      reactions: { understand: 0, beenThere: 0 }
    };
    
    allMessages.unshift(newMessage);
    return storage.set('chatMessages', allMessages);
  }

  addReaction(messageId: string, reactionType: 'understand' | 'beenThere'): boolean {
    const allMessages = storage.get<ChatMessage[]>('chatMessages') || [];
    const messageIndex = allMessages.findIndex(msg => msg.id === messageId);
    
    if (messageIndex === -1) return false;
    
    allMessages[messageIndex].reactions[reactionType]++;
    return storage.set('chatMessages', allMessages);
  }

  // Reminder operations
  getReminders(): Reminder[] {
    return storage.get<Reminder[]>('reminders') || [];
  }

  updateReminder(id: string, updates: Partial<Reminder>): boolean {
    const allReminders = this.getReminders();
    const reminderIndex = allReminders.findIndex(r => r.id === id);
    
    if (reminderIndex === -1) return false;
    
    allReminders[reminderIndex] = { ...allReminders[reminderIndex], ...updates };
    return storage.set('reminders', allReminders);
  }

  addReminder(reminder: Omit<Reminder, 'id'>): boolean {
    const allReminders = this.getReminders();
    const newReminder: Reminder = {
      ...reminder,
      id: `reminder_${Date.now()}`
    };
    
    allReminders.push(newReminder);
    return storage.set('reminders', allReminders);
  }

  // Symptom operations
  getSymptoms(): SymptomInfo[] {
    return storage.get<SymptomInfo[]>('symptoms') || [];
  }

  getSymptomsByCategory(category: 'physical' | 'cognitive' | 'emotional'): SymptomInfo[] {
    const allSymptoms = this.getSymptoms();
    return allSymptoms.filter(symptom => symptom.category === category);
  }

  // Exercise operations
  getExercises(): Exercise[] {
    return storage.get<Exercise[]>('exercises') || [];
  }

  getExercisesByType(type: 'breathing' | 'grounding' | 'movement' | 'relaxation'): Exercise[] {
    const allExercises = this.getExercises();
    return allExercises.filter(exercise => exercise.type === type);
  }

  // Utility operations
  exportData(): string {
    const data = {
      user: this.getUser(),
      dailyTracking: this.getDailyTracking(),
      medicalData: this.getMedicalData(),
      recipes: this.getRecipes(),
      reminders: this.getReminders(),
      exportDate: new Date().toISOString()
    };
    
    return JSON.stringify(data, null, 2);
  }

  clearAllData(): boolean {
    return storage.clear();
  }
}

export const dataService = new DataService();