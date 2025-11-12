import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, TrendingUp, TrendingDown, Activity, Heart, Shield, MapPin, Calendar } from 'lucide-react-native';
import * as Location from 'expo-location';

interface HealthMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: 'good' | 'warning' | 'danger';
  description: string;
}

export default function HealthReport() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [locationName, setLocationName] = useState<string>('Unknown Location');

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required to generate accurate health reports.');
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);

      // Get location name
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        setLocationName(`${address.city || address.district || 'Unknown'}, ${address.region || 'India'}`);
      }
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Location Error', 'Unable to get your current location. Using default data.');
    }
  };

  const healthMetrics: HealthMetric[] = [
    {
      id: '1',
      name: 'Risk Level',
      value: 65,
      unit: '%',
      trend: 'up',
      status: 'warning',
      description: 'Current water-borne disease risk in your area'
    },
    {
      id: '2',
      name: 'Prevention Score',
      value: 85,
      unit: '%',
      trend: 'up',
      status: 'good',
      description: 'Your adherence to prevention guidelines'
    },
    {
      id: '3',
      name: 'Area Safety',
      value: 45,
      unit: '%',
      trend: 'down',
      status: 'danger',
      description: 'Overall safety rating of your current location'
    },
    {
      id: '4',
      name: 'Health Alerts',
      value: 3,
      unit: 'active',
      trend: 'stable',
      status: 'warning',
      description: 'Number of active health alerts in your area'
    }
  ];

  const recentActivities = [
    { date: '2024-01-15', activity: 'Viewed prevention tips', impact: 'positive' },
    { date: '2024-01-14', activity: 'Received cholera alert', impact: 'neutral' },
    { date: '2024-01-13', activity: 'Booked hospital appointment', impact: 'positive' },
    { date: '2024-01-12', activity: 'Entered high-risk area', impact: 'negative' },
    { date: '2024-01-11', activity: 'Completed health survey', impact: 'positive' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return '#10B981';
      case 'warning': return '#F59E0B';
      case 'danger': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} color="#10B981" />;
      case 'down': return <TrendingDown size={16} color="#DC2626" />;
      case 'stable': return <Activity size={16} color="#6B7280" />;
      default: return null;
    }
  };

  const getActivityIcon = (impact: string) => {
    switch (impact) {
      case 'positive': return <Shield size={16} color="#10B981" />;
      case 'negative': return <Activity size={16} color="#DC2626" />;
      case 'neutral': return <Heart size={16} color="#6B7280" />;
      default: return <Activity size={16} color="#6B7280" />;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#2563EB" />
        </TouchableOpacity>
        <Text style={styles.title}>Health Report</Text>
        <Text style={styles.subtitle}>Your personalized health and risk assessment</Text>
      </View>

      {/* Location Info */}
      <View style={styles.locationContainer}>
        <View style={styles.locationHeader}>
          <MapPin size={20} color="#2563EB" />
          <Text style={styles.locationText}>{locationName}</Text>
        </View>
        <Text style={styles.locationSubtext}>Report generated for your current location</Text>
      </View>

      {/* Health Metrics */}
      <View style={styles.metricsContainer}>
        <Text style={styles.sectionTitle}>Health Metrics</Text>
        <View style={styles.metricsGrid}>
          {healthMetrics.map((metric) => (
            <View key={metric.id} style={styles.metricCard}>
              <View style={styles.metricHeader}>
                <Text style={styles.metricName}>{metric.name}</Text>
                {getTrendIcon(metric.trend)}
              </View>
              <View style={styles.metricValue}>
                <Text style={[styles.metricNumber, { color: getStatusColor(metric.status) }]}>
                  {metric.value}
                </Text>
                <Text style={styles.metricUnit}>{metric.unit}</Text>
              </View>
              <Text style={styles.metricDescription}>{metric.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent Activities */}
      <View style={styles.activitiesContainer}>
        <Text style={styles.sectionTitle}>Recent Activities</Text>
        {recentActivities.map((activity, index) => (
          <View key={index} style={styles.activityItem}>
            <View style={styles.activityLeft}>
              {getActivityIcon(activity.impact)}
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>{activity.activity}</Text>
                <Text style={styles.activityDate}>{activity.date}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Recommendations */}
      <View style={styles.recommendationsContainer}>
        <Text style={styles.sectionTitle}>Recommendations</Text>
        <View style={styles.recommendationCard}>
          <Text style={styles.recommendationTitle}>High Risk Area Detected</Text>
          <Text style={styles.recommendationText}>
            Your current location has elevated risk levels. Consider following these precautions:
          </Text>
          <View style={styles.recommendationList}>
            <Text style={styles.recommendationItem}>• Drink only bottled or boiled water</Text>
            <Text style={styles.recommendationItem}>• Avoid street food and raw vegetables</Text>
            <Text style={styles.recommendationItem}>• Wash hands frequently with soap</Text>
            <Text style={styles.recommendationItem}>• Consider visiting a nearby hospital for consultation</Text>
          </View>
        </View>
      </View>

      {/* Generate New Report */}
      <TouchableOpacity style={styles.generateButton} onPress={getCurrentLocation}>
        <Calendar size={20} color="#FFFFFF" />
        <Text style={styles.generateButtonText}>Generate New Report</Text>
      </TouchableOpacity>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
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
  locationContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  locationSubtext: {
    fontSize: 14,
    color: '#6B7280',
  },
  metricsContainer: {
    margin: 24,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    flex: 1,
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  metricUnit: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  metricDescription: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 16,
  },
  activitiesContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityContent: {
    marginLeft: 12,
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  activityDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  recommendationsContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  recommendationCard: {
    backgroundColor: '#FEF2F2',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 8,
  },
  recommendationText: {
    fontSize: 14,
    color: '#991B1B',
    marginBottom: 12,
    lineHeight: 20,
  },
  recommendationList: {
    gap: 4,
  },
  recommendationItem: {
    fontSize: 14,
    color: '#991B1B',
    lineHeight: 20,
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    marginHorizontal: 24,
    marginBottom: 100,
    paddingVertical: 16,
    borderRadius: 12,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});