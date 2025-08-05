import AsyncStorage from '@react-native-async-storage/async-storage';

const REMINDERS_KEY = '@reminders';
const SETTINGS_KEY = '@settings';

export const StorageService = {
  // Save reminders to storage
  async saveReminders(reminders) {
    try {
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
      return true;
    } catch (error) {
      console.error('Error saving reminders:', error);
      return false;
    }
  },

  // Load reminders from storage
  async loadReminders() {
    try {
      const reminders = await AsyncStorage.getItem(REMINDERS_KEY);
      return reminders ? JSON.parse(reminders) : [];
    } catch (error) {
      console.error('Error loading reminders:', error);
      return [];
    }
  },

  // Add a new reminder
  async addReminder(reminder) {
    try {
      const reminders = await this.loadReminders();
      const newReminder = {
        ...reminder,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        completed: false,
      };
      reminders.push(newReminder);
      await this.saveReminders(reminders);
      return newReminder;
    } catch (error) {
      console.error('Error adding reminder:', error);
      return null;
    }
  },

  // Update a reminder
  async updateReminder(reminderId, updates) {
    try {
      const reminders = await this.loadReminders();
      const index = reminders.findIndex(r => r.id === reminderId);
      if (index !== -1) {
        reminders[index] = { ...reminders[index], ...updates };
        await this.saveReminders(reminders);
        return reminders[index];
      }
      return null;
    } catch (error) {
      console.error('Error updating reminder:', error);
      return null;
    }
  },

  // Delete a reminder
  async deleteReminder(reminderId) {
    try {
      const reminders = await this.loadReminders();
      const filteredReminders = reminders.filter(r => r.id !== reminderId);
      await this.saveReminders(filteredReminders);
      return true;
    } catch (error) {
      console.error('Error deleting reminder:', error);
      return false;
    }
  },

  // Save settings
  async saveSettings(settings) {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  },

  // Load settings
  async loadSettings() {
    try {
      const settings = await AsyncStorage.getItem(SETTINGS_KEY);
      return settings ? JSON.parse(settings) : {
        soundEnabled: true,
        vibrationEnabled: true,
        theme: 'light',
      };
    } catch (error) {
      console.error('Error loading settings:', error);
      return {
        soundEnabled: true,
        vibrationEnabled: true,
        theme: 'light',
      };
    }
  },
}; 