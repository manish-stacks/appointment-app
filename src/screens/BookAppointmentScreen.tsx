import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { Text, Button, TextInput, Modal, Portal } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doctorHelpers, appointmentHelpers, dateHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';

const BookAppointmentScreen: React.FC<any> = ({ navigation, route }) => {
  const { doctorId } = route.params;
  const doctor = doctorHelpers.getDoctorById(doctorId);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const nextDays = dateHelpers.getNext7Days();
  const availableSlots = doctor?.availableSlots || [];

  if (!doctor) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Doctor not found</Text>
      </View>
    );
  }

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setShowDatePicker(false);
  };

  const handleTimeSelect = (time: string) => {
    if (appointmentHelpers.isTimeSlotAvailable(doctorId, selectedDate || '', time)) {
      setSelectedTime(time);
    } else {
      Alert.alert('Slot Unavailable', 'This time slot is already booked.');
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Missing Information', 'Please select both date and time');
      return;
    }

    setLoading(true);
    const result = appointmentHelpers.bookAppointment(doctorId, selectedDate, selectedTime, notes);
    setLoading(false);

    if (result.success) {
      Alert.alert(
        'Appointment Booked!',
        `Your appointment with ${doctor.name} on ${dateHelpers.formatDate(selectedDate)} at ${selectedTime} has been confirmed.`,
        [
          {
            text: 'View Appointment',
            onPress: () => navigation.navigate('Appointments'),
          },
          {
            text: 'Back to Home',
            onPress: () => navigation.navigate('Home'),
          },
        ]
      );
    } else {
      Alert.alert('Booking Failed', result.error || 'Could not book appointment');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Doctor Summary */}
      <View style={styles.doctorSummary}>
        <Image source={{ uri: doctor.image }} style={styles.doctorImage} />
        <View style={styles.doctorInfo}>
          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
          <Text style={styles.fee}>${doctor.fee}/consultation</Text>
        </View>
      </View>

      {/* Date Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.datesScroll}
        >
          {nextDays.map((day) => (
            <TouchableOpacity
              key={day.date}
              style={[
                styles.dateCard,
                selectedDate === day.date && styles.dateCardActive,
              ]}
              onPress={() => handleDateSelect(day.date)}
            >
              <Text
                style={[
                  styles.dateDay,
                  selectedDate === day.date && styles.dateDayActive,
                ]}
              >
                {day.dayName}
              </Text>
              <Text
                style={[
                  styles.dateDate,
                  selectedDate === day.date && styles.dateDateActive,
                ]}
              >
                {day.display.split(', ')[1]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Time Selection */}
      {selectedDate && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time</Text>
          <View style={styles.timesGrid}>
            {availableSlots.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.timeSlotActive,
                ]}
                onPress={() => handleTimeSelect(time)}
              >
                <MaterialCommunityIcons
                  name="clock"
                  size={16}
                  color={selectedTime === time ? colors.white : colors.primary}
                />
                <Text
                  style={[
                    styles.timeText,
                    selectedTime === time && styles.timeTextActive,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Notes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
        <TextInput
          mode="outlined"
          placeholder="Any symptoms or concerns..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
          style={styles.notesInput}
          outlineColor={colors.lightGray}
          activeOutlineColor={colors.primary}
        />
      </View>

      {/* Appointment Summary */}
      {selectedDate && selectedTime && (
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Appointment Summary</Text>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Doctor:</Text>
            <Text style={styles.summaryValue}>{doctor.name}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Specialty:</Text>
            <Text style={styles.summaryValue}>{doctor.specialty}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Date:</Text>
            <Text style={styles.summaryValue}>
              {dateHelpers.formatDate(selectedDate)}
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Time:</Text>
            <Text style={styles.summaryValue}>{selectedTime}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Fee:</Text>
            <Text style={styles.summaryValue}>${doctor.fee}</Text>
          </View>
        </View>
      )}

      {/* Book Button */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={handleBookAppointment}
          loading={loading}
          disabled={!selectedDate || !selectedTime || loading}
          style={styles.bookButton}
          labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
        >
          {loading ? 'Booking...' : 'Confirm Appointment'}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  errorText: {
    fontSize: 16,
    color: colors.gray,
  },
  doctorSummary: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  doctorImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },
  specialty: {
    fontSize: 13,
    color: colors.secondary,
    marginTop: 4,
  },
  fee: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.white,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 12,
  },
  datesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  dateCard: {
    width: 70,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.lightGray,
    alignItems: 'center',
    marginRight: 8,
  },
  dateCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateDay: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray,
  },
  dateDayActive: {
    color: colors.white,
  },
  dateDate: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.black,
    marginTop: 4,
  },
  dateDateActive: {
    color: colors.white,
  },
  timesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeSlot: {
    flex: 0.31,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeSlotActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
    marginTop: 4,
  },
  timeTextActive: {
    color: colors.white,
  },
  notesInput: {
    backgroundColor: colors.background,
  },
  summarySection: {
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  summaryLabel: {
    fontSize: 13,
    color: colors.gray,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.black,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  bookButton: {
    paddingVertical: 8,
    backgroundColor: colors.primary,
  },
});

export default BookAppointmentScreen;
