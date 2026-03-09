import { parse, format } from 'date-fns';
import doctors from '../data/doctors.json';
import users from '../data/users.json';
import appointments from '../data/appointments.json';

// Mock user storage (in a real app, this would use secure storage)
let currentUser: any = null;
let storedAppointments: any[] = appointments;

export const authHelpers = {
  // Login user
  loginUser: (email: string, password: string) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      currentUser = { id: user.id, name: user.name, email: user.email, phone: user.phone };
      return { success: true, user: currentUser };
    }
    return { success: false, error: 'Invalid credentials' };
  },

  // Signup new user
  signupUser: (name: string, email: string, password: string, phone: string) => {
    const userExists = users.find(u => u.email === email);
    if (userExists) {
      return { success: false, error: 'Email already registered' };
    }
    
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      phone
    };
    
    users.push(newUser);
    currentUser = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone };
    return { success: true, user: currentUser };
  },

  // Get current user
  getCurrentUser: () => currentUser,

  // Logout
  logout: () => {
    currentUser = null;
  },

  // Check if user is authenticated
  isAuthenticated: () => currentUser !== null,
};

export const doctorHelpers = {
  // Get all doctors
  getAllDoctors: () => doctors,

  // Get doctor by id
  getDoctorById: (id: number) => doctors.find(d => d.id === id),

  // Get unique specialties
  getSpecialties: () => {
    const specialties = [...new Set(doctors.map(d => d.specialty))];
    return specialties.sort();
  },

  // Filter doctors by specialty
  getDoctorsBySpecialty: (specialty: string) => {
    return doctors.filter(d => d.specialty === specialty);
  },

  // Search doctors
  searchDoctors: (query: string) => {
    const lowerQuery = query.toLowerCase();
    return doctors.filter(d => 
      d.name.toLowerCase().includes(lowerQuery) ||
      d.specialty.toLowerCase().includes(lowerQuery)
    );
  },

  // Get featured doctors (top rated)
  getFeaturedDoctors: () => {
    return doctors.sort((a, b) => b.rating - a.rating).slice(0, 5);
  },
};

export const appointmentHelpers = {
  // Book appointment
  bookAppointment: (doctorId: number, date: string, time: string, notes: string = '') => {
    if (!currentUser) {
      return { success: false, error: 'User not authenticated' };
    }

    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) {
      return { success: false, error: 'Doctor not found' };
    }

    const appointment = {
      id: storedAppointments.length + 1,
      userId: currentUser.id,
      doctorId,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date,
      time,
      notes,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    storedAppointments.push(appointment);
    return { success: true, appointment };
  },

  // Get user appointments
  getUserAppointments: (userId?: number) => {
    const id = userId || currentUser?.id;
    if (!id) return [];
    
    return storedAppointments
      .filter(a => a.userId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  // Cancel appointment
  cancelAppointment: (appointmentId: number) => {
    const index = storedAppointments.findIndex(a => a.id === appointmentId);
    if (index === -1) {
      return { success: false, error: 'Appointment not found' };
    }

    storedAppointments[index].status = 'cancelled';
    return { success: true };
  },

  // Get upcoming appointments
  getUpcomingAppointments: () => {
    if (!currentUser) return [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return storedAppointments
      .filter(a => a.userId === currentUser.id && a.status !== 'cancelled')
      .filter(a => new Date(a.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  },

  // Get past appointments
  getPastAppointments: () => {
    if (!currentUser) return [];
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return storedAppointments
      .filter(a => a.userId === currentUser.id)
      .filter(a => new Date(a.date) < today)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  // Check if appointment time is available
  isTimeSlotAvailable: (doctorId: number, date: string, time: string) => {
    return !storedAppointments.some(
      a => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'cancelled'
    );
  },
};

export const dateHelpers = {
  // Format date
  formatDate: (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return format(d, 'MMM dd, yyyy');
  },

  // Get next 7 days
  getNext7Days: () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push({
        date: format(date, 'yyyy-MM-dd'),
        display: format(date, 'EEE, MMM dd'),
        dayName: format(date, 'EEE'),
      });
    }
    
    return dates;
  },

  // Check if date is today
  isToday: (date: string) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return date === today;
  },
};
