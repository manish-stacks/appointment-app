import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Text, Searchbar, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { doctorHelpers } from '../utils/helpers';
import { colors } from '../styles/theme';

const DoctorsListScreen: React.FC<any> = ({ navigation, route }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(
    route.params?.category || null
  );

  const specialties = doctorHelpers.getSpecialties();
  const allDoctors = doctorHelpers.getAllDoctors();

  const filteredDoctors = useMemo(() => {
    let doctors = allDoctors;

    if (route.params?.searchQuery) {
      doctors = doctorHelpers.searchDoctors(route.params.searchQuery);
    } else if (selectedSpecialty) {
      doctors = doctorHelpers.getDoctorsBySpecialty(selectedSpecialty);
    }

    if (searchQuery && !route.params?.searchQuery) {
      doctors = doctors.filter(d =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.specialty.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return doctors;
  }, [selectedSpecialty, searchQuery, route.params?.searchQuery]);

  const handleDoctorPress = (doctorId: number) => {
    navigation.navigate('DoctorDetails', { doctorId });
  };

  const renderDoctorCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.doctorCard}
      onPress={() => handleDoctorPress(item.id)}
    >
      <Image source={{ uri: item.image }} style={styles.doctorImage} />
      <View style={styles.doctorInfo}>
        <Text style={styles.doctorName}>{item.name}</Text>
        <Text style={styles.doctorSpecialty}>{item.specialty}</Text>
        
        <View style={styles.doctorMeta}>
          <View style={styles.ratingContainer}>
            <MaterialCommunityIcons name="star" size={14} color="#FFC107" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
          <Text style={styles.experience}>{item.experience} yrs</Text>
          <Text style={styles.fee}>${item.fee}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color={colors.gray} />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="stethoscope" size={60} color={colors.lightGray} />
      <Text style={styles.emptyText}>No doctors found</Text>
      <Text style={styles.emptySubText}>Try a different search or category</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <Searchbar
          placeholder="Search doctors..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
      </View>

      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Filter by Specialty</Text>
        <FlatList
          data={specialties}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Chip
              style={[
                styles.filterChip,
                selectedSpecialty === item && styles.filterChipActive,
              ]}
              textStyle={[
                styles.filterChipText,
                selectedSpecialty === item && styles.filterChipActiveText,
              ]}
              onPress={() => setSelectedSpecialty(selectedSpecialty === item ? null : item)}
            >
              {item}
            </Chip>
          )}
          scrollEnabled={true}
          contentContainerStyle={styles.filterScroll}
        />
      </View>

      <FlatList
        data={filteredDoctors}
        renderItem={renderDoctorCard}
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
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  searchBar: {
    elevation: 0,
    backgroundColor: colors.background,
  },
  filterSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  filterScroll: {
    paddingRight: 16,
  },
  filterChip: {
    marginRight: 8,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterChipText: {
    color: colors.black,
    fontSize: 12,
  },
  filterChipActiveText: {
    color: colors.white,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    fontWeight: '600',
    color: colors.black,
  },
  doctorSpecialty: {
    fontSize: 13,
    color: colors.secondary,
    marginTop: 4,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.black,
    marginLeft: 4,
  },
  experience: {
    fontSize: 12,
    color: colors.gray,
    marginRight: 12,
  },
  fee: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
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
  },
});

export default DoctorsListScreen;
