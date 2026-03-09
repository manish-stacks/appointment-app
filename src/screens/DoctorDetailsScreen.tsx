import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Text, Button, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doctorHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';

const DoctorDetailsScreen: React.FC<any> = ({ navigation, route }) => {
  const { doctorId } = route.params;
  const doctor = doctorHelpers.getDoctorById(doctorId);

  if (!doctor) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Doctor not found</Text>
      </View>
    );
  }

  const handleBooking = () => {
    navigation.navigate('BookAppointment', { doctorId });
  };

  const renderInfoCard = (icon: string, title: string, value: string | number) => (
    <View style={styles.infoCard}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={24} color={colors.primary} />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: doctor.image }} style={styles.headerImage} />
      </View>

      {/* Doctor Info */}
      <View style={styles.infoSection}>
        <Text style={styles.doctorName}>{doctor.name}</Text>
        <Text style={styles.specialty}>{doctor.specialty}</Text>

        {/* Rating and Review */}
        <View style={styles.ratingContainer}>
          <View style={styles.rating}>
            <MaterialCommunityIcons name="star" size={20} color="#FFC107" />
            <Text style={styles.ratingText}>{doctor.rating}</Text>
            <Text style={styles.ratingSubtext}>(Based on reviews)</Text>
          </View>
        </View>
      </View>

      <Divider style={styles.divider} />

      {/* Key Info Cards */}
      <View style={styles.cardsSection}>
        {renderInfoCard('briefcase', 'Experience', `${doctor.experience} Years`)}
        {renderInfoCard('cash', 'Consultation Fee', `$${doctor.fee}`)}
      </View>

      <Divider style={styles.divider} />

      {/* About Doctor */}
      <View style={styles.aboutSection}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>{doctor.about}</Text>
      </View>

      <Divider style={styles.divider} />

      {/* Available Time Slots */}
      <View style={styles.slotsSection}>
        <Text style={styles.sectionTitle}>Available Time Slots</Text>
        <View style={styles.slotsGrid}>
          {doctor.availableSlots.map((slot, index) => (
            <View key={index} style={styles.slot}>
              <MaterialCommunityIcons name="clock" size={16} color={colors.primary} />
              <Text style={styles.slotText}>{slot}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Booking Button */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={handleBooking}
          style={styles.bookButton}
          labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
        >
          Book Appointment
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
  imageContainer: {
    height: 280,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  infoSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  doctorName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.black,
    textAlign: 'center',
  },
  specialty: {
    fontSize: 16,
    color: colors.secondary,
    marginTop: 4,
    fontWeight: '600',
  },
  ratingContainer: {
    marginTop: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    marginLeft: 6,
  },
  ratingSubtext: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.lightGray,
  },
  cardsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  infoIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#F0F7FF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },
  aboutSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 22,
  },
  slotsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slot: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flex: 0.48,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  slotText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
    marginLeft: 6,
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

export default DoctorDetailsScreen;
