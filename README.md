# Reminder & Alarm App

A modern, feature-rich reminder and alarm mobile application built with React Native and Expo.

## Features

### 🎯 Core Features
- **Create Reminders**: Add reminders with title, description, and custom date/time
- **Multiple Repeat Options**: Once, Daily, Weekly, Monthly
- **Smart Notifications**: Local notifications with sound and vibration
- **Status Tracking**: Mark reminders as complete/incomplete
- **Filtering**: View reminders by status (All, Today, Upcoming, Overdue, Completed)
- **Persistent Storage**: Data saved locally using AsyncStorage

### 📱 User Interface
- **Modern Design**: Clean, iOS-inspired interface
- **Intuitive Navigation**: Tab-based navigation with stack screens
- **Responsive Layout**: Works on both iOS and Android
- **Visual Status Indicators**: Color-coded status for different reminder states
- **Swipe Actions**: Quick actions for completing and deleting reminders

### 🔔 Notification System
- **Local Notifications**: Works even when app is closed
- **Sound & Vibration**: Customizable notification preferences
- **Recurring Notifications**: Automatic rescheduling for repeat reminders
- **Permission Handling**: Graceful permission requests

### ⚙️ Settings & Customization
- **Notification Preferences**: Toggle sound and vibration
- **Theme Support**: Light/Dark theme (framework ready)
- **Data Management**: Clear all data option
- **Test Notifications**: Built-in notification testing

## Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and build tools
- **React Navigation**: Navigation between screens
- **Expo Notifications**: Local notification system
- **AsyncStorage**: Local data persistence
- **React Native Vector Icons**: Icon library

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator (for Android development)
- Physical device for testing notifications

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd reminder-alarm-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ReminderCard.js
├── screens/            # App screens
│   ├── HomeScreen.js
│   ├── AddReminderScreen.js
│   ├── SettingsScreen.js
│   └── ReminderDetailScreen.js
├── services/           # Business logic services
│   └── notificationService.js
└── utils/             # Utility functions
    ├── storage.js
    └── dateUtils.js
```

## Usage

### Creating a Reminder
1. Tap the "+" button on the home screen
2. Enter a title (required)
3. Add an optional description
4. Select date and time
5. Choose repeat option (Once, Daily, Weekly, Monthly)
6. Tap "Create Reminder"

### Managing Reminders
- **Complete**: Tap the circle icon to mark as complete
- **Delete**: Tap the trash icon to delete
- **View Details**: Tap on a reminder card to see full details
- **Filter**: Use the filter buttons to view different reminder categories

### Settings
- **Notifications**: Toggle sound and vibration
- **Test Notifications**: Send a test notification
- **Theme**: Switch between light and dark themes
- **Clear Data**: Remove all reminders and settings

## Configuration

### App Configuration (`app.json`)
- App name and version
- Platform-specific settings
- Notification permissions
- Icon and splash screen paths

### Notification Setup
The app automatically requests notification permissions on first launch. For production builds, you'll need to:

1. Set up an Expo project ID
2. Configure push notification certificates
3. Update the `projectId` in `App.js`

## Development

### Available Scripts
- `npm start`: Start the Expo development server
- `npm run android`: Run on Android emulator
- `npm run ios`: Run on iOS simulator
- `npm run web`: Run in web browser

### Code Style
- Follow React Native best practices
- Use functional components with hooks
- Implement proper error handling
- Add loading states for async operations

## Testing

### Manual Testing Checklist
- [ ] Create new reminders
- [ ] Test all repeat options
- [ ] Verify notifications work
- [ ] Test completion/deletion
- [ ] Check filtering functionality
- [ ] Test settings options
- [ ] Verify data persistence

### Device Testing
- Test on both iOS and Android devices
- Verify notifications work when app is closed
- Test with different time zones
- Check performance with many reminders

## Troubleshooting

### Common Issues

1. **Notifications not working**
   - Check device notification permissions
   - Ensure app is not in battery optimization mode
   - Test with Expo Go app first

2. **Build errors**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall
   - Update Expo CLI: `npm install -g @expo/cli`

3. **Performance issues**
   - Limit number of reminders (recommended: < 1000)
   - Use proper list optimization
   - Implement pagination for large datasets

## Future Enhancements

- [ ] Cloud sync with backend
- [ ] Multiple reminder categories
- [ ] Custom notification sounds
- [ ] Widget support
- [ ] Apple Watch integration
- [ ] Voice input for reminders
- [ ] Location-based reminders
- [ ] Sharing reminders
- [ ] Export/import functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review Expo documentation

---

**Note**: This app is designed for educational and personal use. For production deployment, additional security measures and testing should be implemented. 