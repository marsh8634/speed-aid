import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput } from 'react-native';
import { MapPin, Phone, Clock, Star, Search, Filter, Calendar, Navigation } from 'lucide-react-native';

interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: number;
  rating: number;
  specialties: string[];
  availability: 'available' | 'busy' | 'unavailable';
  emergencyServices: boolean;
  waterBorneTreatment: boolean;
}

export default function AppointmentsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const hospitals: Hospital[] = [
    {
      id: '1',
      name: 'All India Institute of Medical Sciences (AIIMS)',
      address: 'Ansari Nagar, New Delhi',
      phone: '+91 11 2659 3333',
      distance: 2.5,
      rating: 4.8,
      specialties: ['Gastroenterology', 'Infectious Diseases', 'Emergency Medicine'],
      availability: 'available',
      emergencyServices: true,
      waterBorneTreatment: true
    },
    {
      id: '2',
      name: 'Fortis Hospital Gurgaon',
      address: 'Sector 44, Gurgaon, Haryana',
      phone: '+91 124 496 2200',
      distance: 8.3,
      rating: 4.6,
      specialties: ['Internal Medicine', 'Gastroenterology'],
      availability: 'busy',
      emergencyServices: true,
      waterBorneTreatment: true
    },
    {
      id: '3',
      name: 'Max Super Speciality Hospital',
      address: 'Saket, New Delhi',
      phone: '+91 11 2651 5050',
      distance: 5.7,
      rating: 4.5,
      specialties: ['Gastroenterology', 'Internal Medicine', 'Pediatrics'],
      availability: 'available',
      emergencyServices: true,
      waterBorneTreatment: true
    },
    {
      id: '4',
      name: 'Apollo Hospital Delhi',
      address: 'Sarita Vihar, New Delhi',
      phone: '+91 11 2692 5858',
      distance: 7.2,
      rating: 4.4,
      specialties: ['Infectious Diseases', 'Emergency Medicine'],
      availability: 'available',
      emergencyServices: true,
      waterBorneTreatment: false
    },
    {
      id: '5',
      name: 'Sir Ganga Ram Hospital',
      address: 'Rajinder Nagar, New Delhi',
      phone: '+91 11 2575 0000',
      distance: 4.1,
      rating: 4.7,
      specialties: ['Gastroenterology', 'Internal Medicine'],
      availability: 'unavailable',
      emergencyServices: true,
      waterBorneTreatment: true
    },
    {
      id: '6',
      name: 'Medanta - The Medicity',
      address: 'Sector 38, Gurgaon, Haryana',
      phone: '+91 124 414 1414',
      distance: 12.8,
      rating: 4.6,
      specialties: ['Gastroenterology', 'Infectious Diseases', 'Pediatrics'],
      availability: 'available',
      emergencyServices: true,
      waterBorneTreatment: true
    }
  ];

  const specialties = ['all', 'Gastroenterology', 'Infectious Diseases', 'Internal Medicine', 'Emergency Medicine', 'Pediatrics'];

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return '#10B981';
      case 'busy': return '#F59E0B';
      case 'unavailable': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available': return 'Available';
      case 'busy': return 'Busy';
      case 'unavailable': return 'Unavailable';
      default: return 'Unknown';
    }
  };

  const bookAppointment = (hospital: Hospital) => {
    if (hospital.availability === 'unavailable') {
      Alert.alert(
        'Hospital Unavailable',
        'This hospital is currently not accepting appointments. Please try another hospital or call directly.'
      );
      return;
    }

    Alert.alert(
      'Book Appointment',
      `Would you like to book an appointment at ${hospital.name}?`,
      [
        { text: 'Call Hospital', onPress: () => callHospital(hospital.phone) },
        { text: 'Book Online', onPress: () => bookOnline(hospital) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const callHospital = (phone: string) => {
    Alert.alert('Calling Hospital', `Dialing ${phone}...`);
  };

  const bookOnline = (hospital: Hospital) => {
    Alert.alert(
      'Appointment Booked',
      `Your appointment request has been sent to ${hospital.name}. You will receive a confirmation call within 2 hours.`
    );
  };

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         hospital.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            hospital.specialties.includes(selectedSpecialty);
    return matchesSearch && matchesSpecialty;
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Hospitals</Text>
        <Text style={styles.subtitle}>Find water-borne disease treatment centers</Text>
      </View>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchText}
            placeholder="Search hospitals..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          {specialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={[
                styles.filterButton,
                selectedSpecialty === specialty && styles.filterButtonActive
              ]}
              onPress={() => setSelectedSpecialty(specialty)}
            >
              <Text style={[
                styles.filterText,
                selectedSpecialty === specialty && styles.filterTextActive
              ]}>
                {specialty === 'all' ? 'All Specialties' : specialty}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Emergency Banner */}
      <TouchableOpacity style={styles.emergencyBanner}>
        <View style={styles.emergencyIcon}>
          <Phone size={24} color="#DC2626" />
        </View>
        <View style={styles.emergencyContent}>
          <Text style={styles.emergencyTitle}>Emergency Helpline</Text>
          <Text style={styles.emergencyText}>Call 102 for immediate medical assistance</Text>
        </View>
      </TouchableOpacity>

      {/* Hospitals List */}
      <View style={styles.hospitalsContainer}>
        <Text style={styles.sectionTitle}>
          {filteredHospitals.length} Hospitals Found
        </Text>
        
        {filteredHospitals.map((hospital) => (
          <View key={hospital.id} style={styles.hospitalCard}>
            <View style={styles.hospitalHeader}>
              <View style={styles.hospitalLeft}>
                <Text style={styles.hospitalName}>{hospital.name}</Text>
                <View style={styles.ratingContainer}>
                  <Star size={16} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>{hospital.rating}</Text>
                </View>
              </View>
              <View style={styles.hospitalRight}>
                <View style={[styles.availabilityBadge, { backgroundColor: getAvailabilityColor(hospital.availability) + '20' }]}>
                  <Text style={[styles.availabilityText, { color: getAvailabilityColor(hospital.availability) }]}>
                    {getAvailabilityText(hospital.availability)}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.hospitalDetails}>
              <View style={styles.detailItem}>
                <MapPin size={16} color="#6B7280" />
                <Text style={styles.detailText}>{hospital.address}</Text>
              </View>
              <View style={styles.detailItem}>
                <Navigation size={16} color="#6B7280" />
                <Text style={styles.detailText}>{hospital.distance} km away</Text>
              </View>
              <View style={styles.detailItem}>
                <Phone size={16} color="#6B7280" />
                <Text style={styles.detailText}>{hospital.phone}</Text>
              </View>
            </View>

            <View style={styles.specialtiesContainer}>
              <Text style={styles.specialtiesLabel}>Specialties:</Text>
              <View style={styles.specialtiesTags}>
                {hospital.specialties.map((specialty, index) => (
                  <View key={index} style={styles.specialtyTag}>
                    <Text style={styles.specialtyText}>{specialty}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.servicesContainer}>
              {hospital.emergencyServices && (
                <View style={styles.serviceItem}>
                  <Clock size={14} color="#10B981" />
                  <Text style={styles.serviceText}>24/7 Emergency</Text>
                </View>
              )}
              {hospital.waterBorneTreatment && (
                <View style={styles.serviceItem}>
                  <View style={styles.waterDropIcon} />
                  <Text style={styles.serviceText}>Water-borne Treatment</Text>
                </View>
              )}
            </View>

            <View style={styles.hospitalActions}>
              <TouchableOpacity 
                style={styles.callButton}
                onPress={() => callHospital(hospital.phone)}
              >
                <Phone size={16} color="#2563EB" />
                <Text style={styles.callButtonText}>Call</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[
                  styles.bookButton,
                  hospital.availability === 'unavailable' && styles.bookButtonDisabled
                ]}
                onPress={() => bookAppointment(hospital)}
              >
                <Calendar size={16} color="#FFFFFF" />
                <Text style={styles.bookButtonText}>Book Appointment</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  searchContainer: {
    padding: 24,
    paddingBottom: 16,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#111827',
  },
  filtersContainer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  filtersScroll: {
    paddingRight: 24,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  emergencyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    marginBottom: 16,
  },
  emergencyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 2,
  },
  emergencyText: {
    fontSize: 14,
    color: '#991B1B',
  },
  hospitalsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  hospitalCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  hospitalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  hospitalLeft: {
    flex: 1,
    marginRight: 12,
  },
  hospitalName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
    fontWeight: '500',
  },
  hospitalRight: {
    alignItems: 'flex-end',
  },
  availabilityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  hospitalDetails: {
    marginBottom: 12,
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
    flex: 1,
  },
  specialtiesContainer: {
    marginBottom: 12,
  },
  specialtiesLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  specialtiesTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  specialtyTag: {
    backgroundColor: '#EBF4FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  specialtyText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
  },
  servicesContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 16,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceText: {
    fontSize: 12,
    color: '#10B981',
    marginLeft: 4,
    fontWeight: '500',
  },
  waterDropIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#3B82F6',
  },
  hospitalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  callButtonText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  bookButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
  },
  bookButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});