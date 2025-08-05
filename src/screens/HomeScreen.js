import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReminderCard from '../components/ReminderCard';
import { StorageService } from '../utils/storage';
import { NotificationService } from '../services/notificationService';
import { DateUtils } from '../utils/dateUtils';

const HomeScreen = ({ navigation }) => {
  const [reminders, setReminders] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, today, upcoming, completed

  useEffect(() => {
    loadReminders();
    setupNotifications();
  }, []);

  const setupNotifications = async () => {
    const hasPermission = await NotificationService.requestPermissions();
    if (hasPermission) {
      await NotificationService.setupNotificationChannel();
    }
  };

  const loadReminders = async () => {
    try {
      const loadedReminders = await StorageService.loadReminders();
      setReminders(loadedReminders);
    } catch (error) {
      console.error('Error loading reminders:', error);
      Alert.alert('Error', 'Failed to load reminders');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReminders();
    setRefreshing(false);
  };

  const handleToggleComplete = async (reminderId, completed) => {
    try {
      const updatedReminder = await StorageService.updateReminder(reminderId, {
        completed,
        completedAt: completed ? new Date().toISOString() : null,
      });

      if (updatedReminder) {
        setReminders(prev => 
          prev.map(r => r.id === reminderId ? updatedReminder : r)
        );

        // Handle notification
        if (completed) {
          await NotificationService.cancelNotification(reminderId);
        } else if (updatedReminder.repeat !== 'once') {
          // Reschedule for recurring reminders
          await NotificationService.scheduleRecurringNotification(updatedReminder);
        }
      }
    } catch (error) {
      console.error('Error toggling reminder:', error);
      Alert.alert('Error', 'Failed to update reminder');
    }
  };

  const handleDeleteReminder = async (reminderId) => {
    try {
      const success = await StorageService.deleteReminder(reminderId);
      if (success) {
        setReminders(prev => prev.filter(r => r.id !== reminderId));
        await NotificationService.cancelNotification(reminderId);
      }
    } catch (error) {
      console.error('Error deleting reminder:', error);
      Alert.alert('Error', 'Failed to delete reminder');
    }
  };

  const handleReminderPress = (reminder) => {
    navigation.navigate('ReminderDetail', { reminder });
  };

  const getFilteredReminders = () => {
    const now = new Date();
    
    switch (filter) {
      case 'today':
        return reminders.filter(r => DateUtils.isToday(r.dateTime));
      case 'upcoming':
        return reminders.filter(r => !r.completed && new Date(r.dateTime) > now);
      case 'completed':
        return reminders.filter(r => r.completed);
      case 'overdue':
        return reminders.filter(r => !r.completed && DateUtils.isPast(r.dateTime));
      default:
        return reminders;
    }
  };

  const getFilteredCount = () => {
    return getFilteredReminders().length;
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="notifications-off-outline" size={64} color="#8E8E93" />
      <Text style={styles.emptyTitle}>No Reminders</Text>
      <Text style={styles.emptySubtitle}>
        {filter === 'all' 
          ? 'Create your first reminder to get started'
          : `No ${filter} reminders found`
        }
      </Text>
      {filter === 'all' && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddReminder')}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Reminder</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderFilterButton = (filterType, label, icon) => (
    <TouchableOpacity
      style={[styles.filterButton, filter === filterType && styles.activeFilterButton]}
      onPress={() => setFilter(filterType)}
    >
      <Ionicons 
        name={icon} 
        size={16} 
        color={filter === filterType ? '#FFFFFF' : '#007AFF'} 
      />
      <Text style={[styles.filterText, filter === filterType && styles.activeFilterText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reminders</Text>
        <TouchableOpacity
          style={styles.addIcon}
          onPress={() => navigation.navigate('AddReminder')}
        >
          <Ionicons name="add" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        {renderFilterButton('all', 'All', 'list')}
        {renderFilterButton('today', 'Today', 'today')}
        {renderFilterButton('upcoming', 'Upcoming', 'calendar')}
        {renderFilterButton('overdue', 'Overdue', 'warning')}
        {renderFilterButton('completed', 'Done', 'checkmark-circle')}
      </View>

      <FlatList
        data={getFilteredReminders()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ReminderCard
            reminder={item}
            onPress={handleReminderPress}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteReminder}
          />
        )}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {getFilteredCount() > 0 && (
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {getFilteredCount()} reminder{getFilteredCount() !== 1 ? 's' : ''}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  addIcon: {
    padding: 4,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
  },
  activeFilterButton: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#007AFF',
    marginLeft: 4,
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingVertical: 8,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
});

export default HomeScreen; 