import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Text, Button, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect as useRNFocusEffect } from '@react-navigation/native';
import { appointmentHelpers, dateHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';
const MyAppointmentsScreen: React.FC<any> = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  useRNFocusEffect(
    React.useCallback(() => {
      loadAppointments();
    }, [])
  );

  const loadAppointments = () => {
    if (activeTab === 'upcoming') {
      const upcomingAppts = appointmentHelpers.getUpcomingAppointments();
      setAppointments(upcomingAppts);
    } else {
      const pastAppts = appointmentHelpers.getPastAppointments();
      setAppointments(pastAppts);
    }
  };

  const handleCancelAppointment = (appointmentId: number) => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        {
          text: 'No',
          onPress: () => {},
        },
        {
          text: 'Yes, Cancel',
          onPress: () => {
            appointmentHelpers.cancelAppointment(appointmentId);
            loadAppointments();
            Alert.alert('Success', 'Appointment cancelled successfully');
          },
        },
      ]
    );
  };

  const handleTabChange = (tab: 'upcoming' | 'past') => {
    setActiveTab(tab);
    if (tab === 'upcoming') {
      const upcomingAppts = appointmentHelpers.getUpcomingAppointments();
      setAppointments(upcomingAppts);
    } else {
      const pastAppts = appointmentHelpers.getPastAppointments();
      setAppointments(pastAppts);
    }
  };

  const renderAppointmentCard = ({ item }: any) => (
    <View style={styles.appointmentCard}>
      <View style={styles.appointmentHeader}>
        <View>
          <Text style={styles.doctorName}>{item.doctorName}</Text>
          <Text style={styles.specialty}>{item.specialty}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            item.status === 'confirmed' && styles.statusConfirmed,
            item.status === 'cancelled' && styles.statusCancelled,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              item.status === 'confirmed' && styles.statusConfirmedText,
              item.status === 'cancelled' && styles.statusCancelledText,
            ]}
          >
            {item.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
          </Text>
        </View>
      </View>

      <Divider style={styles.divider} />

      <View style={styles.appointmentDetails}>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons name="calendar" size={18} color={colors.primary} />
          <Text style={styles.detailText}>{dateHelpers.formatDate(item.date)}</Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons name="clock" size={18} color={colors.primary} />
          <Text style={styles.detailText}>{item.time}</Text>
        </View>
        {item.notes && (
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="note-text" size={18} color={colors.primary} />
            <Text style={styles.detailText} numberOfLines={1}>
              {item.notes}
            </Text>
          </View>
        )}
      </View>

      {activeTab === 'upcoming' && item.status === 'confirmed' && (
        <View style={styles.actionButtons}>
          <Button
            mode="text"
            textColor={colors.error}
            onPress={() => handleCancelAppointment(item.id)}
            style={styles.cancelButton}
          >
            Cancel
          </Button>
        </View>
      )}
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons
        name={activeTab === 'upcoming' ? 'calendar-blank' : 'history'}
        size={60}
        color={colors.lightGray}
      />
      <Text style={styles.emptyText}>
        {activeTab === 'upcoming'
          ? 'No upcoming appointments'
          : 'No past appointments'}
      </Text>
      <Text style={styles.emptySubText}>
        {activeTab === 'upcoming'
          ? 'Book an appointment with a doctor'
          : 'Your appointment history will appear here'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Appointments</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
          onPress={() => handleTabChange('upcoming')}
        >
          <MaterialCommunityIcons
            name="calendar-check"
            size={20}
            color={activeTab === 'upcoming' ? colors.primary : colors.gray}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.tabTextActive,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'past' && styles.tabActive]}
          onPress={() => handleTabChange('past')}
        >
          <MaterialCommunityIcons
            name="history"
            size={20}
            color={activeTab === 'past' ? colors.primary : colors.gray}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'past' && styles.tabTextActive,
            ]}
          >
            Past
          </Text>
        </TouchableOpacity>
      </View>

      {/* Appointments List */}
      <FlatList
        data={appointments}
        renderItem={renderAppointmentCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  tabsContainer: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray,
  },
  tabTextActive: {
    color: colors.primary,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexGrow: 1,
  },
  appointmentCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
  },
  specialty: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  statusConfirmed: {
    backgroundColor: '#E8F5E9',
  },
  statusCancelled: {
    backgroundColor: '#FFEBEE',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.gray,
  },
  statusConfirmedText: {
    color: '#2E7D3E',
  },
  statusCancelledText: {
    color: '#E24C4C',
  },
  divider: {
    height: 1,
    backgroundColor: colors.lightGray,
    marginBottom: 12,
  },
  appointmentDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailText: {
    fontSize: 13,
    color: colors.black,
    fontWeight: '500',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    paddingTop: 12,
  },
  cancelButton: {
    marginRight: -8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.black,
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default MyAppointmentsScreen;
