// Date utility functions
export const DateUtils = {
  // Format date for display
  formatDate(date) {
    const now = new Date();
    const reminderDate = new Date(date);
    const diffTime = reminderDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Tomorrow';
    } else if (diffDays === -1) {
      return 'Yesterday';
    } else if (diffDays > 1 && diffDays <= 7) {
      return reminderDate.toLocaleDateString('en-US', { weekday: 'long' });
    } else {
      return reminderDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: reminderDate.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      });
    }
  },

  // Format time for display
  formatTime(date) {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  },

  // Format date and time for display
  formatDateTime(date) {
    return `${this.formatDate(date)} at ${this.formatTime(date)}`;
  },

  // Check if date is today
  isToday(date) {
    const today = new Date();
    const checkDate = new Date(date);
    return (
      checkDate.getDate() === today.getDate() &&
      checkDate.getMonth() === today.getMonth() &&
      checkDate.getFullYear() === today.getFullYear()
    );
  },

  // Check if date is tomorrow
  isTomorrow(date) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkDate = new Date(date);
    return (
      checkDate.getDate() === tomorrow.getDate() &&
      checkDate.getMonth() === tomorrow.getMonth() &&
      checkDate.getFullYear() === tomorrow.getFullYear()
    );
  },

  // Check if date is in the past
  isPast(date) {
    return new Date(date) < new Date();
  },

  // Get relative time string
  getRelativeTime(date) {
    const now = new Date();
    const reminderDate = new Date(date);
    const diffTime = reminderDate - now;
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffMinutes < 0) {
      return 'Overdue';
    } else if (diffMinutes < 60) {
      return `${diffMinutes} min${diffMinutes !== 1 ? 's' : ''}`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    } else {
      return this.formatDate(date);
    }
  },

  // Get next occurrence for recurring reminders
  getNextOccurrence(date, repeat) {
    const baseDate = new Date(date);
    const now = new Date();
    
    if (repeat === 'once') {
      return baseDate;
    }

    let nextDate = new Date(baseDate);
    
    while (nextDate <= now) {
      switch (repeat) {
        case 'daily':
          nextDate.setDate(nextDate.getDate() + 1);
          break;
        case 'weekly':
          nextDate.setDate(nextDate.getDate() + 7);
          break;
        case 'monthly':
          nextDate.setMonth(nextDate.getMonth() + 1);
          break;
        default:
          return baseDate;
      }
    }
    
    return nextDate;
  },

  // Create a date object from date and time strings
  createDateTime(dateString, timeString) {
    const [year, month, day] = dateString.split('-').map(Number);
    const [hour, minute] = timeString.split(':').map(Number);
    return new Date(year, month - 1, day, hour, minute);
  },

  // Get current date in YYYY-MM-DD format
  getCurrentDateString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
  },

  // Get current time in HH:MM format
  getCurrentTimeString() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  },
}; 