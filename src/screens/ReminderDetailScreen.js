import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StorageService } from '../utils/storage';
import { NotificationService } from '../services/notificationService';
import { DateUtils } from '../utils/dateUtils';

const ReminderDetailScreen = ({ route, navigation }) => {
  const { reminder } = route.params;
  const [isCompleted, setIsCompleted] = useState(reminder.completed);

  const handleToggleComplete = async () => {
    try {
      const newCompletedState = !isCompleted;
      const updatedReminder = await StorageService.updateReminder(reminder.id, {
        completed: newCompletedState,
        completedAt: newCompletedState ? new Date().toISOString() : null,
      });

      if (updatedReminder) {
        setIsCompleted(newCompletedState);
        
        // Handle notification
        if (newCompletedState) {
          await NotificationService.cancelNotification(reminder.id);
        } else if (reminder.repeat !== 'once') {
          await NotificationService.scheduleRecurringNotification(updatedReminder);
        }
      }
    } catch (error) {
      console.error('Error toggling reminder:', error);
      Alert.alert('Error', 'Failed to update reminder');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const success = await StorageService.deleteReminder(reminder.id);
              if (success) {
                await NotificationService.cancelNotification(reminder.id);
                navigation.goBack();
              }
            } catch (error) {
              console.error('Error deleting reminder:', error);
              Alert.alert('Error', 'Failed to delete reminder');
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    // For now, we'll just go back to the home screen
    // In a full implementation, you'd navigate to an edit screen
    Alert.alert('Edit Reminder', 'Edit functionality will be implemented in the next version');
  };

  const getStatusColor = () => {
    if (isCompleted) return '#34C759';
    if (DateUtils.isPast(reminder.dateTime)) return '#FF3B30';
    if (DateUtils.isToday(reminder.dateTime)) return '#FF9500';
    if (DateUtils.isTomorrow(reminder.dateTime)) return '#007AFF';
    return '#8E8E93';
  };

  const getStatusText = () => {
    if (isCompleted) return 'Completed';
    if (DateUtils.isPast(reminder.dateTime)) return 'Overdue';
    if (DateUtils.isToday(reminder.dateTime)) return 'Today';
    if (DateUtils.isTomorrow(reminder.dateTime)) return 'Tomorrow';
    return DateUtils.formatDate(reminder.dateTime);
  };

  const renderInfoRow = (icon, title, value, color = '#000000') => (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={20} color={color} style={styles.infoIcon} />
      <View style={styles.infoContent}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={[styles.infoValue, { color }]}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={[styles.title, isCompleted && styles.completedText]}>
              {reminder.title}
            </Text>
            {reminder.repeat !== 'once' && (
              <View style={styles.repeatBadge}>
                <Ionicons name="repeat" size={12} color="#007AFF" />
                <Text style={styles.repeatText}>{reminder.repeat}</Text>
              </View>
            )}
          </View>
          
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
          </View>
        </View>

        {reminder.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={[styles.description, isCompleted && styles.completedText]}>
              {reminder.description}
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          
          {renderInfoRow(
            'time-outline',
            'Time',
            DateUtils.formatTime(reminder.dateTime),
            getStatusColor()
          )}
          
          {renderInfoRow(
            'calendar-outline',
            'Date',
            DateUtils.formatDate(reminder.dateTime),
            getStatusColor()
          )}
          
          {renderInfoRow(
            'repeat',
            'Repeat',
            reminder.repeat.charAt(0).toUpperCase() + reminder.repeat.slice(1),
            '#007AFF'
          )}
          
          {renderInfoRow(
            'create-outline',
            'Created',
            DateUtils.formatDateTime(reminder.createdAt),
            '#8E8E93'
          )}
          
          {isCompleted && reminder.completedAt && (
            renderInfoRow(
              'checkmark-circle',
              'Completed',
              DateUtils.formatDateTime(reminder.completedAt),
              '#34C759'
            )
          )}
        </View>

        {!isCompleted && DateUtils.isPast(reminder.dateTime) && (
          <View style={styles.overdueWarning}>
            <Ionicons name="warning" size={20} color="#FF3B30" />
            <Text style={styles.overdueText}>This reminder is overdue</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.completeButton]}
          onPress={handleToggleComplete}
        >
          <Ionicons
            name={isCompleted ? 'refresh' : 'checkmark'}
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.actionButtonText}>
            {isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
          </Text>
        </TouchableOpacity>

        <View style={styles.secondaryActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={handleEdit}
          >
            <Ionicons name="create-outline" size={20} color="#007AFF" />
            <Text style={[styles.actionButtonText, styles.editButtonText]}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}
          >
            <Ionicons name="trash-outline" size={20} color="#FF3B30" />
            <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  repeatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  repeatText: {
    fontSize: 12,
    color: '#007AFF',
    marginLeft: 4,
    textTransform: 'capitalize',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoIcon: {
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  overdueWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE5E5',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderRadius: 8,
  },
  overdueText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  completeButton: {
    backgroundColor: '#34C759',
    marginBottom: 12,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  editButton: {
    backgroundColor: '#E3F2FD',
  },
  deleteButton: {
    backgroundColor: '#FFE5E5',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  editButtonText: {
    color: '#007AFF',
  },
  deleteButtonText: {
    color: '#FF3B30',
  },
});

export default ReminderDetailScreen; 