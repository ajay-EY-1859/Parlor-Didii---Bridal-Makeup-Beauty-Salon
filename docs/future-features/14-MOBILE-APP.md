# 📱 React Native Mobile App

## Overview
Native mobile app for iOS & Android using React Native / Expo, sharing the same backend API.

## Tech Stack
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **State**: React Context (same pattern as web)
- **API**: Axios (same endpoints)
- **UI Kit**: React Native Paper or NativeWind (Tailwind for RN)

## Screens
### Customer App
```
├── SplashScreen
├── LoginScreen
├── RegisterScreen
├── HomeScreen (services, offers)
├── BookingScreen (select service → date → time → confirm)
├── MyBookingsScreen (history + cancel)
├── ProfileScreen
├── GalleryScreen (swipeable gallery)
└── NotificationsScreen
```

### Employee App (separate or tab)
```
├── ScheduleScreen (today's appointments)
├── BookingDetailScreen
├── AttendanceScreen (check-in/out)
└── ProfileScreen
```

## Push Notifications
- Use Expo Notifications + backend integration
- Booking reminders, status updates

## Offline Support
- AsyncStorage for cached data
- Queue bookings when offline → sync when online

## Estimated Time: 2-3 weeks
