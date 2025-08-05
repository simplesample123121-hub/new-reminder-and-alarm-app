import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const NotificationService = {
  // Schedule a notification
  async scheduleNotification(reminder) {
    try {
      const trigger = new Date(reminder.dateTime);
      
      // Cancel any existing notification for this reminder
      await this.cancelNotification(reminder.id);

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: reminder.title,
          body: reminder.description || 'Time for your reminder!',
          data: { reminderId: reminder.id },
          sound: true,
        },
        trigger: {
          date: trigger,
          repeats: reminder.repeat !== 'once',
        },
      });

      return notificationId;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  },

  // Cancel a notification
  async cancelNotification(reminderId) {
    try {
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      const notificationToCancel = scheduledNotifications.find(
        notification => notification.content.data?.reminderId === reminderId
      );
      
      if (notificationToCancel) {
        await Notifications.cancelScheduledNotificationAsync(notificationToCancel.identifier);
      }
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  },

  // Cancel all notifications
  async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  },

  // Get all scheduled notifications
  async getScheduledNotifications() {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error getting scheduled notifications:', error);
      return [];
    }
  },

  // Request permissions
  async requestPermissions() {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting permissions:', error);
      return false;
    }
  },

  // Check if permissions are granted
  async checkPermissions() {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error checking permissions:', error);
      return false;
    }
  },

  // Set up notification channel for Android
  async setupNotificationChannel() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
        sound: true,
      });
    }
  },

  // Schedule recurring notification based on repeat type
  async scheduleRecurringNotification(reminder) {
    try {
      const trigger = new Date(reminder.dateTime);
      
      let repeatConfig = null;
      
      switch (reminder.repeat) {
        case 'daily':
          repeatConfig = {
            hour: trigger.getHours(),
            minute: trigger.getMinutes(),
            repeats: true,
          };
          break;
        case 'weekly':
          repeatConfig = {
            weekday: trigger.getDay(),
            hour: trigger.getHours(),
            minute: trigger.getMinutes(),
            repeats: true,
          };
          break;
        case 'monthly':
          repeatConfig = {
            day: trigger.getDate(),
            hour: trigger.getHours(),
            minute: trigger.getMinutes(),
            repeats: true,
          };
          break;
        default:
          repeatConfig = {
            date: trigger,
            repeats: false,
          };
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: reminder.title,
          body: reminder.description || 'Time for your reminder!',
          data: { reminderId: reminder.id },
          sound: true,
        },
        trigger: repeatConfig,
      });

      return notificationId;
    } catch (error) {
      console.error('Error scheduling recurring notification:', error);
      return null;
    }
  },
}; 