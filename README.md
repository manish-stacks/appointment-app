# Doctor Appointment Mobile App

A fully functional React Native Expo mobile application for booking doctor appointments. The app features user authentication, doctor search and filtering, appointment booking, and appointment management.

## Features

- **User Authentication**
  - Login and Signup screens
  - Mock authentication with local JSON data
  - Form validation
  - Secure password handling

- **Home Screen**
  - Welcome message for logged-in users
  - Doctor categories/specialties
  - Featured doctors (top-rated)
  - Quick search functionality

- **Doctor Discovery**
  - Browse all doctors
  - Filter doctors by specialty
  - Search doctors by name or specialty
  - View doctor profiles with ratings and experience

- **Doctor Profiles**
  - Detailed doctor information
  - Ratings and reviews
  - Experience and consultation fees
  - Available time slots
  - About doctor section

- **Appointment Booking**
  - Select appointment date (next 7 days)
  - Select available time slots
  - Add optional notes/symptoms
  - Appointment confirmation
  - Real-time slot availability checking

- **Appointment Management**
  - View upcoming appointments
  - View past appointments
  - Cancel upcoming appointments
  - Appointment status tracking

- **User Profile**
  - View user information
  - Statistics (upcoming, completed, total appointments)
  - Quick access to settings
  - Logout functionality

## Project Structure

```
src/
├── components/          # Reusable components
├── screens/            # Screen components
│   ├── LoginScreen.tsx
│   ├── SignupScreen.tsx
│   ├── HomeScreen.tsx
│   ├── DoctorsListScreen.tsx
│   ├── DoctorDetailsScreen.tsx
│   ├── BookAppointmentScreen.tsx
│   ├── MyAppointmentsScreen.tsx
│   └── ProfileScreen.tsx
├── navigation/         # Navigation setup
│   └── AppNavigator.tsx
├── context/           # React Context
│   └── AuthContext.tsx
├── data/              # Mock data (JSON)
│   ├── doctors.json
│   ├── users.json
│   └── appointments.json
├── styles/            # Theme and styling
│   └── theme.ts
└── utils/             # Utility functions
    └── helpers.ts
```

## Technology Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - React Native development platform
- **React Navigation** - Navigation library
  - Stack Navigator for screen stacks
  - Bottom Tab Navigator for main navigation
- **React Native Paper** - Material Design components
- **Expo Vector Icons** - Icons library
- **TypeScript** - Type safety
- **Date-fns** - Date utility functions

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI installed globally

### Steps

1. **Clone or extract the project**
   ```bash
   cd doctor-appointment-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the Expo server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on your device**
   - **iOS**: Press `i` to open iOS Simulator
   - **Android**: Press `a` to open Android Emulator
   - **Web**: Press `w` to open in web browser

### Demo Credentials

For testing, use these credentials:

- **Email**: john@example.com
- **Password**: password123

Other available test accounts:
- jane@example.com (password123)
- robert@example.com (password123)

## Mock Data

The app uses local JSON files for data storage:

- **doctors.json** - 8 sample doctors with different specialties
- **users.json** - 3 sample user accounts
- **appointments.json** - Empty initially, stores booked appointments

### Available Doctor Specialties
- Cardiologist
- Dentist
- Neurologist
- Orthopedic
- Dermatologist

## Key Screens

### Authentication Screens
- **LoginScreen**: User login with email and password
- **SignupScreen**: New user registration with validation

### Main App Screens
- **HomeScreen**: Dashboard with search, categories, and featured doctors
- **DoctorsListScreen**: Browse and filter doctors
- **DoctorDetailsScreen**: Detailed doctor profile and booking
- **BookAppointmentScreen**: Multi-step appointment booking
- **MyAppointmentsScreen**: View and manage appointments
- **ProfileScreen**: User profile and account settings

## UI/UX Design

### Color Scheme
- **Primary**: #2E7D9E (Blue)
- **Secondary**: #0C6F5F (Teal)
- **Accent**: #4FEE9B (Green)
- **Background**: #F5F5F5 (Light Gray)
- **White**: #FFFFFF
- **Black**: #1C1C1C
- **Error**: #E24C4C (Red)

### Design Features
- Clean, modern healthcare UI
- Rounded card components
- Consistent spacing and typography
- Material Design principles
- Responsive layouts
- Loading and empty states
- Form validation feedback

## Navigation Flow

```
Authentication Stack (when not logged in)
├── Login Screen
└── Signup Screen

App Stack (when logged in)
├── Home Tab (Stack)
│   ├── Home Screen
│   ├── Doctors List
│   ├── Doctor Details
│   └── Book Appointment
├── Appointments Tab
│   └── My Appointments
└── Profile Tab
    └── Profile Screen
```

## API & Data Management

### Authentication Helpers
- `loginUser()` - Validate user credentials
- `signupUser()` - Create new user account
- `getCurrentUser()` - Get logged-in user info
- `logout()` - Clear user session

### Doctor Helpers
- `getAllDoctors()` - Get all doctors
- `getDoctorById()` - Get specific doctor
- `getSpecialties()` - Get available specialties
- `getDoctorsBySpecialty()` - Filter by specialty
- `searchDoctors()` - Search by name/specialty
- `getFeaturedDoctors()` - Get top-rated doctors

### Appointment Helpers
- `bookAppointment()` - Create new appointment
- `getUserAppointments()` - Get user's appointments
- `cancelAppointment()` - Cancel appointment
- `getUpcomingAppointments()` - Get future appointments
- `getPastAppointments()` - Get past appointments

### Date Helpers
- `formatDate()` - Format date strings
- `getNext7Days()` - Get next 7 days
- `isToday()` - Check if date is today

## Future Enhancements

- Push notifications for appointments
- Real payment integration (Stripe, PayPal)
- Doctor ratings and reviews system
- Video consultation support
- Appointment reminders
- Prescription management
- Chat with doctor
- Multi-language support
- Dark mode theme
- Cloud backend integration (Firebase, Node.js)
- Appointment rescheduling
- Insurance integration

## Troubleshooting

### Port conflicts
If you get a port already in use error:
```bash
expo start -c  # Clear cache and restart
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Metro bundler issues
```bash
watchman watch-del-all
npm start -- --reset-cache
```

### Device not connecting
- Ensure device and computer are on same network
- Use LAN option when asked during `expo start`
- Try scanning QR code from Expo app

## Performance Tips

- Screens use FlatList for efficient rendering
- Lazy loading for doctor images
- Memoized selectors for filtered data
- Optimized re-renders with React hooks

## Security Considerations

In a production app, implement:
- Secure password hashing (bcrypt)
- JWT token authentication
- Encrypted storage for sensitive data
- HTTPS for API calls
- Input validation and sanitization
- Rate limiting for API endpoints

## License

This project is for educational purposes.

## Support

For issues or questions, please refer to the project documentation or Expo documentation at https://docs.expo.dev.

## Getting Started with Expo

To learn more about Expo and React Native:
- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)

---

**Built with Expo, React Native, and TypeScript**
