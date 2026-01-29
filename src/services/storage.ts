/**
 * SessionStorage abstraction layer for data persistence
 * Provides type-safe storage operations with error handling
 */

class StorageService {
  private prefix = 'hashimoto_app_';

  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  /**
   * Store data in sessionStorage
   */
  set<T>(key: string, data: T): boolean {
    try {
      const serializedData = JSON.stringify(data);
      sessionStorage.setItem(this.getKey(key), serializedData);
      return true;
    } catch (error) {
      console.error(`Failed to store data for key ${key}:`, error);
      return false;
    }
  }

  /**
   * Retrieve data from sessionStorage
   */
  get<T>(key: string): T | null {
    try {
      const item = sessionStorage.getItem(this.getKey(key));
      if (item === null) {
        return null;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Failed to retrieve data for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove data from sessionStorage
   */
  remove(key: string): boolean {
    try {
      sessionStorage.removeItem(this.getKey(key));
      return true;
    } catch (error) {
      console.error(`Failed to remove data for key ${key}:`, error);
      return false;
    }
  }

  /**
   * Clear all app data from sessionStorage
   */
  clear(): boolean {
    try {
      const keys = Object.keys(sessionStorage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          sessionStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Failed to clear storage:', error);
      return false;
    }
  }

  /**
   * Check if a key exists in storage
   */
  exists(key: string): boolean {
    return sessionStorage.getItem(this.getKey(key)) !== null;
  }

  /**
   * Get all keys for this app
   */
  getAllKeys(): string[] {
    const keys = Object.keys(sessionStorage);
    return keys
      .filter(key => key.startsWith(this.prefix))
      .map(key => key.replace(this.prefix, ''));
  }
}

export const storage = new StorageService();