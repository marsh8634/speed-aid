import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, TriangleAlert as AlertTriangle, MapPin, Thermometer, Droplet, Activity, TrendingUp, Bell } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface WeatherData {
  location: string;
  rainfall: number;
  temperature: number;
  humidity: number;
  riskLevel: 'low' | 'moderate' | 'high';
}

interface DiseaseAlert {
  id: string;
  disease: string;
  location: string;
  severity: 'low' | 'moderate' | 'high';
  cases: number;
  timestamp: string;
}

export default function DashboardScreen() {
  const { user } = useAuth();
  const [weatherData, setWeatherData] = useState<WeatherData>({
    location: 'Delhi, India',
    rainfall: 45,
    temperature: 28,
    humidity: 72,
    riskLevel: 'moderate'
  });

  const [alerts, setAlerts] = useState<DiseaseAlert[]>([
    {
      id: '1',
      disease: 'Cholera',
      location: 'Delhi NCR',
      severity: 'high',
      cases: 23,
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      disease: 'Diarrhea',
      location: 'Gurgaon',
      severity: 'moderate',
      cases: 15,
      timestamp: '4 hours ago'
    },
    {
      id: '3',
      disease: 'Amoebiasis',
      location: 'Noida',
      severity: 'low',
      cases: 8,
      timestamp: '6 hours ago'
    }
  ]);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return '#10B981';
      case 'moderate': return '#F59E0B';
      case 'high': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const getRiskText = (level: string) => {
    switch (level) {
      case 'low': return 'Low Risk';
      case 'moderate': return 'Moderate Risk';
      case 'high': return 'High Risk';
      default: return 'Unknown';
    }
  };

  const showLocationAlert = () => {
    Alert.alert(
      'High Risk Area Detected',
      'Heavy rainfall in your area increases the risk of water-borne diseases. Take necessary precautions.',
      [
        { text: 'View Prevention Tips', onPress: () => {} },
        { text: 'OK', style: 'default' }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton} onPress={showLocationAlert}>
          <Bell size={20} color="#2563EB" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      {/* Current Location Risk */}
      <View style={[styles.riskCard, { borderLeftColor: getRiskColor(weatherData.riskLevel) }]}>
        <View style={styles.riskHeader}>
          <MapPin size={20} color={getRiskColor(weatherData.riskLevel)} />
          <Text style={styles.riskLocation}>{weatherData.location}</Text>
        </View>
        <Text style={[styles.riskLevel, { color: getRiskColor(weatherData.riskLevel) }]}>
          {getRiskText(weatherData.riskLevel)}
        </Text>
        <Text style={styles.riskDescription}>
          Based on current rainfall and environmental conditions
        </Text>
      </View>

      {/* Weather Data */}
      <View style={styles.weatherContainer}>
        <Text style={styles.sectionTitle}>Environmental Conditions</Text>
        <View style={styles.weatherGrid}>
          <View style={styles.weatherItem}>
            <Droplet size={24} color="#3B82F6" />
            <Text style={styles.weatherValue}>{weatherData.rainfall}mm</Text>
            <Text style={styles.weatherLabel}>Rainfall (24h)</Text>
          </View>
          <View style={styles.weatherItem}>
            <Thermometer size={24} color="#EF4444" />
            <Text style={styles.weatherValue}>{weatherData.temperature}°C</Text>
            <Text style={styles.weatherLabel}>Temperature</Text>
          </View>
          <View style={styles.weatherItem}>
            <Activity size={24} color="#10B981" />
            <Text style={styles.weatherValue}>{weatherData.humidity}%</Text>
            <Text style={styles.weatherLabel}>Humidity</Text>
          </View>
        </View>
      </View>

      {/* Disease Alerts */}
      <View style={styles.alertsContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Alerts</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        
        {alerts.map((alert) => (
          <View key={alert.id} style={styles.alertCard}>
            <View style={styles.alertLeft}>
              <View style={[styles.alertIcon, { backgroundColor: `${getRiskColor(alert.severity)}20` }]}>
                <AlertTriangle size={16} color={getRiskColor(alert.severity)} />
              </View>
              <View style={styles.alertContent}>
                <Text style={styles.alertDisease}>{alert.disease}</Text>
                <Text style={styles.alertLocation}>{alert.location}</Text>
                <Text style={styles.alertTime}>{alert.timestamp}</Text>
              </View>
            </View>
            <View style={styles.alertRight}>
              <Text style={[styles.alertCases, { color: getRiskColor(alert.severity) }]}>
                {alert.cases} cases
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/prevention-tips' as any)}
          >
            <Shield size={24} color="#2563EB" />
            <Text style={styles.actionText}>Prevention Tips</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/(tabs)/appointments')}
          >
            <MapPin size={24} color="#2563EB" />
            <Text style={styles.actionText}>Find Hospitals</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/health-report' as any)}
          >
            <TrendingUp size={24} color="#2563EB" />
            <Text style={styles.actionText}>Health Report</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push('/alerts-manager' as any)}
          >
            <Bell size={24} color="#2563EB" />
            <Text style={styles.actionText}>Set Alerts</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 16,
    color: '#6B7280',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  riskCard: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  riskLocation: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginLeft: 8,
  },
  riskLevel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  riskDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  weatherContainer: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  weatherGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weatherItem: {
    alignItems: 'center',
    flex: 1,
  },
  weatherValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  weatherLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  alertsContainer: {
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '500',
  },
  alertCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  alertLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertDisease: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  alertLocation: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  alertTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  alertRight: {
    alignItems: 'flex-end',
  },
  alertCases: {
    fontSize: 14,
    fontWeight: '600',
  },
  actionsContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 0,
    marginBottom: 100,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: (width - 88) / 2,
    backgroundColor: '#F8FAFC',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2563EB',
    marginTop: 8,
    textAlign: 'center',
  },
});