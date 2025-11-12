import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Bell, MapPin, Clock, TriangleAlert as AlertTriangle, Shield, Settings } from 'lucide-react-native';
import * as Notifications from 'expo-notifications';
import * as Location from 'expo-location';

interface AlertSettings {
  diseaseOutbreaks: boolean;
  highRiskAreas: boolean;
  weatherAlerts: boolean;
  hospitalUpdates: boolean;
  emergencyAlerts: boolean;
}

interface ActiveAlert {
  id: string;
  type: 'outbreak' | 'weather' | 'emergency' | 'hospital';
  title: string;
  message: string;
  location: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
  read: boolean;
}

export default function AlertsManager() {
  const [notificationPermission, setNotificationPermission] = useState<boolean>(false);
  const [locationPermission, setLocationPermission] = useState<boolean>(false);
  const [alertSettings, setAlertSettings] = useState<AlertSettings>({
    diseaseOutbreaks: true,
    highRiskAreas: true,
    weatherAlerts: true,
    hospitalUpdates: false,
    emergencyAlerts: true,
  });

  const [activeAlerts, setActiveAlerts] = useState<ActiveAlert[]>([
    {
      id: '1',
      type: 'outbreak',
      title: 'Cholera Outbreak Alert',
      message: 'New cholera cases reported in Delhi NCR. Take immediate precautions.',
      location: 'Delhi NCR',
      timestamp: '2 hours ago',
      severity: 'high',
      read: false
    },
    {
      id: '2',
      type: 'weather',
      title: 'Heavy Rainfall Warning',
      message: 'Heavy rainfall expected in your area. Increased risk of water contamination.',
      location: 'Gurgaon',
      timestamp: '4 hours ago',
      severity: 'medium',
      read: false
    },
    {
      id: '3',
      type: 'hospital',
      title: 'Hospital Capacity Update',
      message: 'AIIMS Delhi has increased capacity for water-borne disease treatment.',
      location: 'New Delhi',
      timestamp: '1 day ago',
      severity: 'low',
      read: true
    }
  ]);

  useEffect(() => {
    checkPermissions();
    setupNotifications();
  }, []);

  const checkPermissions = async () => {
    // Check notification permissions
    const { status: notificationStatus } = await Notifications.getPermissionsAsync();
    setNotificationPermission(notificationStatus === 'granted');

    // Check location permissions
    const { status: locationStatus } = await Location.getForegroundPermissionsAsync();
    setLocationPermission(locationStatus === 'granted');
  };

  const setupNotifications = async () => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  };

  const requestNotificationPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setNotificationPermission(status === 'granted');
    
    if (status === 'granted') {
      Alert.alert('Success', 'Notification permissions granted! You will now receive health alerts.');
    } else {
      Alert.alert('Permission Denied', 'Please enable notifications in your device settings to receive important health alerts.');
    }
  };

  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setLocationPermission(status === 'granted');
    
    if (status === 'granted') {
      Alert.alert('Success', 'Location permissions granted! You will receive location-based alerts.');
    } else {
      Alert.alert('Permission Denied', 'Please enable location services to receive area-specific health alerts.');
    }
  };

  const sendTestNotification = async () => {
    if (!notificationPermission) {
      Alert.alert('Permission Required', 'Please enable notifications first.');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'SPEED AiD Test Alert',
        body: 'This is a test notification. Your alert system is working properly!',
        data: { type: 'test' },
      },
      trigger: { seconds: 1 },
    });

    Alert.alert('Test Sent', 'A test notification has been sent!');
  };

  const updateAlertSetting = (key: keyof AlertSettings, value: boolean) => {
    setAlertSettings(prev => ({ ...prev, [key]: value }));
  };

  const markAsRead = (alertId: string) => {
    setActiveAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, read: true } : alert
      )
    );
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#DC2626';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'outbreak': return <AlertTriangle size={20} color="#DC2626" />;
      case 'weather': return <MapPin size={20} color="#3B82F6" />;
      case 'emergency': return <Shield size={20} color="#DC2626" />;
      case 'hospital': return <Bell size={20} color="#10B981" />;
      default: return <Bell size={20} color="#6B7280" />;
    }
  };

  const unreadCount = activeAlerts.filter(alert => !alert.read).length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#2563EB" />
        </TouchableOpacity>
        <Text style={styles.title}>Health Alerts</Text>
        <Text style={styles.subtitle}>
          {unreadCount > 0 ? `${unreadCount} unread alerts` : 'All alerts read'}
        </Text>
      </View>

      {/* Permissions Status */}
      <View style={styles.permissionsContainer}>
        <Text style={styles.sectionTitle}>Permissions</Text>
        
        <View style={styles.permissionItem}>
          <View style={styles.permissionLeft}>
            <Bell size={20} color={notificationPermission ? '#10B981' : '#DC2626'} />
            <Text style={styles.permissionText}>Push Notifications</Text>
          </View>
          <TouchableOpacity 
            style={[styles.permissionButton, notificationPermission && styles.permissionButtonActive]}
            onPress={requestNotificationPermission}
          >
            <Text style={[styles.permissionButtonText, notificationPermission && styles.permissionButtonTextActive]}>
              {notificationPermission ? 'Enabled' : 'Enable'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.permissionItem}>
          <View style={styles.permissionLeft}>
            <MapPin size={20} color={locationPermission ? '#10B981' : '#DC2626'} />
            <Text style={styles.permissionText}>Location Services</Text>
          </View>
          <TouchableOpacity 
            style={[styles.permissionButton, locationPermission && styles.permissionButtonActive]}
            onPress={requestLocationPermission}
          >
            <Text style={[styles.permissionButtonText, locationPermission && styles.permissionButtonTextActive]}>
              {locationPermission ? 'Enabled' : 'Enable'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.testButton} onPress={sendTestNotification}>
          <Text style={styles.testButtonText}>Send Test Notification</Text>
        </TouchableOpacity>
      </View>

      {/* Alert Settings */}
      <View style={styles.settingsContainer}>
        <Text style={styles.sectionTitle}>Alert Preferences</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <AlertTriangle size={20} color="#DC2626" />
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Disease Outbreaks</Text>
              <Text style={styles.settingSubtitle}>Get notified about new disease outbreaks</Text>
            </View>
          </View>
          <Switch
            value={alertSettings.diseaseOutbreaks}
            onValueChange={(value) => updateAlertSetting('diseaseOutbreaks', value)}
            trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
            thumbColor={alertSettings.diseaseOutbreaks ? '#2563EB' : '#F3F4F6'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <MapPin size={20} color="#F59E0B" />
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>High Risk Areas</Text>
              <Text style={styles.settingSubtitle}>Alerts when entering high-risk zones</Text>
            </View>
          </View>
          <Switch
            value={alertSettings.highRiskAreas}
            onValueChange={(value) => updateAlertSetting('highRiskAreas', value)}
            trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
            thumbColor={alertSettings.highRiskAreas ? '#2563EB' : '#F3F4F6'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Shield size={20} color="#3B82F6" />
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Weather Alerts</Text>
              <Text style={styles.settingSubtitle}>Heavy rainfall and flood warnings</Text>
            </View>
          </View>
          <Switch
            value={alertSettings.weatherAlerts}
            onValueChange={(value) => updateAlertSetting('weatherAlerts', value)}
            trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
            thumbColor={alertSettings.weatherAlerts ? '#2563EB' : '#F3F4F6'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Bell size={20} color="#10B981" />
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Hospital Updates</Text>
              <Text style={styles.settingSubtitle}>Capacity and service updates</Text>
            </View>
          </View>
          <Switch
            value={alertSettings.hospitalUpdates}
            onValueChange={(value) => updateAlertSetting('hospitalUpdates', value)}
            trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
            thumbColor={alertSettings.hospitalUpdates ? '#2563EB' : '#F3F4F6'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Shield size={20} color="#DC2626" />
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Emergency Alerts</Text>
              <Text style={styles.settingSubtitle}>Critical health emergencies</Text>
            </View>
          </View>
          <Switch
            value={alertSettings.emergencyAlerts}
            onValueChange={(value) => updateAlertSetting('emergencyAlerts', value)}
            trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
            thumbColor={alertSettings.emergencyAlerts ? '#2563EB' : '#F3F4F6'}
          />
        </View>
      </View>

      {/* Active Alerts */}
      <View style={styles.alertsContainer}>
        <Text style={styles.sectionTitle}>Recent Alerts</Text>
        
        {activeAlerts.map((alert) => (
          <TouchableOpacity 
            key={alert.id} 
            style={[styles.alertCard, !alert.read && styles.alertCardUnread]}
            onPress={() => markAsRead(alert.id)}
          >
            <View style={styles.alertHeader}>
              <View style={styles.alertLeft}>
                {getTypeIcon(alert.type)}
                <View style={styles.alertContent}>
                  <Text style={[styles.alertTitle, !alert.read && styles.alertTitleUnread]}>
                    {alert.title}
                  </Text>
                  <Text style={styles.alertLocation}>{alert.location}</Text>
                </View>
              </View>
              <View style={styles.alertRight}>
                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) + '20' }]}>
                  <Text style={[styles.severityText, { color: getSeverityColor(alert.severity) }]}>
                    {alert.severity.toUpperCase()}
                  </Text>
                </View>
                {!alert.read && <View style={styles.unreadDot} />}
              </View>
            </View>
            <Text style={styles.alertMessage}>{alert.message}</Text>
            <View style={styles.alertFooter}>
              <Clock size={14} color="#6B7280" />
              <Text style={styles.alertTime}>{alert.timestamp}</Text>
            </View>
          </TouchableOpacity>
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
  permissionsContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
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
  permissionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  permissionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  permissionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginLeft: 12,
  },
  permissionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DC2626',
  },
  permissionButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  permissionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#DC2626',
  },
  permissionButtonTextActive: {
    color: '#FFFFFF',
  },
  testButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  settingsContainer: {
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingContent: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  alertsContainer: {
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
  alertCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  alertCardUnread: {
    backgroundColor: '#EBF4FF',
    borderColor: '#93C5FD',
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  alertLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertContent: {
    marginLeft: 12,
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  alertTitleUnread: {
    fontWeight: '600',
  },
  alertLocation: {
    fontSize: 14,
    color: '#6B7280',
  },
  alertRight: {
    alignItems: 'flex-end',
    position: 'relative',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  severityText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    position: 'absolute',
    top: -4,
    right: -4,
  },
  alertMessage: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  alertFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertTime: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
});