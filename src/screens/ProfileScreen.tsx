import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Text, Button, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { appointmentHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';
import { useFocusEffect } from '@react-navigation/native';

const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalAppointments: 0,
    upcomingAppointments: 0,
    completedAppointments: 0,
  });

  useFocusEffect(
    React.useCallback(() => {
      loadStats();
    }, [])
  );

  const loadStats = () => {
    const allAppointments = appointmentHelpers.getUserAppointments();
    const upcomingAppointments = appointmentHelpers.getUpcomingAppointments();
    const pastAppointments = appointmentHelpers.getPastAppointments();

    setStats({
      totalAppointments: allAppointments.length,
      upcomingAppointments: upcomingAppointments.length,
      completedAppointments: pastAppointments.length,
    });
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        onPress: () => { },
      },
      {
        text: 'Logout',
        onPress: () => {
          logout();
        },
      },
    ]);
  };

  const renderStatCard = (icon: string, label: string, value: number) => (
    <View style={styles.statCard}>
      <View style={styles.statIcon}>
        <MaterialCommunityIcons name={icon} size={24} color={colors.primary} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const renderProfileItem = (icon: string, label: string, value: string) => (
    <View style={styles.profileItem}>
      <View style={styles.profileItemLeft}>
        <MaterialCommunityIcons name={icon} size={20} color={colors.primary} />
        <Text style={styles.profileItemLabel}>{label}</Text>
      </View>
      <Text style={styles.profileItemValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <MaterialCommunityIcons name="account-circle" size={80} color={colors.primary} />
        </View>
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      {/* Statistics */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Statistics</Text>
        <View style={styles.statsGrid}>
          {renderStatCard('calendar-check', 'Upcoming', stats.upcomingAppointments)}
          {renderStatCard('history', 'Completed', stats.completedAppointments)}
          {renderStatCard('calendar-multiple', 'Total', stats.totalAppointments)}
        </View>
      </View>

      {/* Profile Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Information</Text>
        <View style={styles.profileItems}>
          {renderProfileItem('account', 'Full Name', user?.name || 'N/A')}
          <Divider style={styles.itemDivider} />
          {renderProfileItem('email', 'Email', user?.email || 'N/A')}
          <Divider style={styles.itemDivider} />
          {renderProfileItem('phone', 'Phone', user?.phone || 'N/A')}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="bell" size={20} color={colors.primary} />
          <Text style={styles.actionText}>Notifications</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
        <Divider style={styles.itemDivider} />
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="cog" size={20} color={colors.primary} />
          <Text style={styles.actionText}>Settings</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
        <Divider style={styles.itemDivider} />
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="help-circle" size={20} color={colors.primary} />
          <Text style={styles.actionText}>Help & Support</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
      </View>

      {/* About & Legal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="information" size={20} color={colors.primary} />
          <Text style={styles.actionText}>About DocBook</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
        <Divider style={styles.itemDivider} />
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="file-document" size={20} color={colors.primary} />
          <Text style={styles.actionText}>Terms & Conditions</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
        <Divider style={styles.itemDivider} />
        <TouchableOpacity style={styles.actionItem}>
          <MaterialCommunityIcons name="shield-check" size={20} color={colors.primary} />
          <Text style={styles.actionText}>Privacy Policy</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={colors.gray} />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
          buttonColor={colors.error}
        >
          Logout
        </Button>
      </View>

      <Text style={styles.version}>Version 1.0.0</Text>
    </ScrollView>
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
    paddingVertical: 24,
    paddingTop: 30,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  userEmail: {
    fontSize: 14,
    color: '#B8E5FF',
    marginTop: 4,
  },
  section: {
    marginTop: 16,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 12,
  },
  statsSection: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 1,
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  profileItems: {
    paddingVertical: 8,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileItemLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  profileItemValue: {
    fontSize: 14,
    color: colors.gray,
  },
  itemDivider: {
    height: 1,
    backgroundColor: colors.lightGray,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
    flex: 1,
  },
  logoutContainer: {
    marginHorizontal: 16,
    marginVertical: 24,
  },
  logoutButton: {
    paddingVertical: 8,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.gray,
    paddingBottom: 20,
  },
});

export default ProfileScreen;
