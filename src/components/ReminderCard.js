import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DateUtils } from '../utils/dateUtils';

const ReminderCard = ({ reminder, onPress, onToggleComplete, onDelete }) => {
  const isOverdue = DateUtils.isPast(reminder.dateTime) && !reminder.completed;
  const isToday = DateUtils.isToday(reminder.dateTime);
  const isTomorrow = DateUtils.isTomorrow(reminder.dateTime);

  const getStatusColor = () => {
    if (reminder.completed) return '#34C759';
    if (isOverdue) return '#FF3B30';
    if (isToday) return '#FF9500';
    if (isTomorrow) return '#007AFF';
    return '#8E8E93';
  };

  const getStatusText = () => {
    if (reminder.completed) return 'Completed';
    if (isOverdue) return 'Overdue';
    if (isToday) return 'Today';
    if (isTomorrow) return 'Tomorrow';
    return DateUtils.formatDate(reminder.dateTime);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(reminder.id) },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={[styles.card, reminder.completed && styles.completedCard]}
      onPress={() => onPress(reminder)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, reminder.completed && styles.completedText]}>
            {reminder.title}
          </Text>
          {reminder.repeat !== 'once' && (
            <View style={styles.repeatBadge}>
              <Ionicons name="repeat" size={12} color="#007AFF" />
              <Text style={styles.repeatText}>{reminder.repeat}</Text>
            </View>
          )}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onToggleComplete(reminder.id, !reminder.completed)}
          >
            <Ionicons
              name={reminder.completed ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={reminder.completed ? '#34C759' : '#8E8E93'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleDelete}
          >
            <Ionicons name="trash-outline" size={20} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>

      {reminder.description && (
        <Text style={[styles.description, reminder.completed && styles.completedText]}>
          {reminder.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={styles.timeContainer}>
          <Ionicons name="time-outline" size={16} color={getStatusColor()} />
          <Text style={[styles.timeText, { color: getStatusColor() }]}>
            {DateUtils.formatTime(reminder.dateTime)}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusText()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  completedCard: {
    opacity: 0.6,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginRight: 8,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#8E8E93',
  },
  repeatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  repeatText: {
    fontSize: 10,
    color: '#007AFF',
    marginLeft: 2,
    textTransform: 'capitalize',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 4,
    marginLeft: 8,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default ReminderCard; 