import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Text, Searchbar, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { doctorHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';

const HomeScreen: React.FC<any> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { user } = useAuth();
  const specialties = doctorHelpers.getSpecialties();
  const featuredDoctors = doctorHelpers.getFeaturedDoctors();

  const handleCategorySelect = (category: string) => {
    navigation.navigate('DoctorsList', { category });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      navigation.navigate('DoctorsList', { searchQuery: query });
    }
  };

  const handleDoctorPress = (doctorId: number) => {
    navigation.navigate('DoctorDetails', { doctorId });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name}!</Text>
          <Text style={styles.subGreeting}>Find your perfect doctor</Text>
        </View>
        <MaterialCommunityIcons name="hospital-box" size={40} color={colors.primary} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search doctors or specialty"
          onChangeText={handleSearch}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={{ fontSize: 14 }}
        />
      </View>

      {/* Categories Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Specialties</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
        >
          {specialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={styles.categoryCard}
              onPress={() => handleCategorySelect(specialty)}
            >
              <View style={styles.categoryIconContainer}>
                <MaterialCommunityIcons
                  name={getIconForSpecialty(specialty)}
                  size={28}
                  color={colors.white}
                />
              </View>
              <Text style={styles.categoryName} numberOfLines={2}>{specialty}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Doctors Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Rated Doctors</Text>
          <TouchableOpacity onPress={() => navigation.navigate('DoctorsList')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {featuredDoctors.map((doctor) => (
          <TouchableOpacity
            key={doctor.id}
            style={styles.doctorCard}
            onPress={() => handleDoctorPress(doctor.id)}
          >
            <Image
              source={{ uri: doctor.image }}
              style={styles.doctorImage}
            />
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
              <View style={styles.doctorDetails}>
                <View style={styles.rating}>
                  <MaterialCommunityIcons name="star" size={14} color="#FFC107" />
                  <Text style={styles.ratingText}>{doctor.rating}</Text>
                </View>
                <Text style={styles.experience}>{doctor.experience} yrs exp</Text>
              </View>
              <Text style={styles.fee}>${doctor.fee}/consultation</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={colors.gray} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const getIconForSpecialty = (specialty: string): string => {
  const icons: { [key: string]: string } = {
    Cardiologist: 'heart',
    Dentist: 'tooth',
    Neurologist: 'brain',
    Orthopedic: 'bone',
    Dermatologist: 'face',
    Pediatrician: 'baby-face',
    Psychiatrist: 'head-thinking',
    Ophthalmologist: 'eye',
  };
  return icons[specialty] || 'hospital-box';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingTop: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  subGreeting: {
    fontSize: 14,
    color: '#B8E5FF',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 10,
    zIndex: 1,
  },
  searchBar: {
    elevation: 2,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
  },
  viewAll: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
  categoriesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 16,
    paddingBottom: 8,
  },
  categoryIconContainer: {
    width: 70,
    height: 70,
    backgroundColor: colors.primary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
    textAlign: 'center',
    width: 70,
  },
  doctorCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  doctorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.black,
  },
  doctorSpecialty: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  doctorDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
    marginLeft: 4,
  },
  experience: {
    fontSize: 12,
    color: colors.gray,
  },
  fee: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
});

export default HomeScreen;
