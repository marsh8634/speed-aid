import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Activity, TrendingUp, TriangleAlert as AlertTriangle, Droplets, Shield, Users } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface MonitoringData {
  disease: string;
  cases: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  risk: 'low' | 'moderate' | 'high';
  areas: string[];
}

export default function MonitoringScreen() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  
  const monitoringData: MonitoringData[] = [
    {
      disease: 'Cholera',
      cases: 89,
      trend: 'up',
      change: 12,
      risk: 'high',
      areas: ['Delhi', 'Gurgaon', 'Faridabad']
    },
    {
      disease: 'Diarrhea',
      cases: 156,
      trend: 'down',
      change: -8,
      risk: 'moderate',
      areas: ['Noida', 'Ghaziabad', 'Delhi']
    },
    {
      disease: 'Amoebiasis',
      cases: 34,
      trend: 'stable',
      change: 0,
      risk: 'low',
      areas: ['Delhi NCR', 'Meerut']
    },
    {
      disease: 'Typhoid',
      cases: 67,
      trend: 'up',
      change: 15,
      risk: 'moderate',
      areas: ['Punjab', 'Haryana']
    },
    {
      disease: 'Hepatitis A',
      cases: 23,
      trend: 'down',
      change: -5,
      risk: 'low',
      areas: ['Uttar Pradesh', 'Delhi']
    },
    {
      disease: 'Dysentery',
      cases: 45,
      trend: 'stable',
      change: 2,
      risk: 'moderate',
      areas: ['Rajasthan', 'Punjab']
    }
  ];

  const timeframes = [
    { key: 'day', label: 'Today' },
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return '#10B981';
      case 'moderate': return '#F59E0B';
      case 'high': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} color="#DC2626" />;
      case 'down': return <TrendingUp size={16} color="#10B981" style={{ transform: [{ rotate: '180deg' }] }} />;
      case 'stable': return <Activity size={16} color="#6B7280" />;
      default: return null;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return '#DC2626';
      case 'down': return '#10B981';
      case 'stable': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const totalCases = monitoringData.reduce((sum, data) => sum + data.cases, 0);
  const highRiskDiseases = monitoringData.filter(data => data.risk === 'high').length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Disease Monitoring</Text>
        <Text style={styles.subtitle}>Real-time tracking of water-borne diseases</Text>
      </View>

      {/* Timeframe Selection */}
      <View style={styles.timeframeContainer}>
        {timeframes.map((timeframe) => (
          <TouchableOpacity
            key={timeframe.key}
            style={[
              styles.timeframeButton,
              selectedTimeframe === timeframe.key && styles.timeframeButtonActive
            ]}
            onPress={() => setSelectedTimeframe(timeframe.key)}
          >
            <Text style={[
              styles.timeframeText,
              selectedTimeframe === timeframe.key && styles.timeframeTextActive
            ]}>
              {timeframe.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Users size={24} color="#2563EB" />
          </View>
          <Text style={styles.statValue}>{totalCases}</Text>
          <Text style={styles.statLabel}>Total Cases</Text>
        </View>
        
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <AlertTriangle size={24} color="#DC2626" />
          </View>
          <Text style={styles.statValue}>{highRiskDiseases}</Text>
          <Text style={styles.statLabel}>High Risk</Text>
        </View>
        
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Shield size={24} color="#10B981" />
          </View>
          <Text style={styles.statValue}>6</Text>
          <Text style={styles.statLabel}>Monitored</Text>
        </View>
      </View>

      {/* Disease Cards */}
      <View style={styles.diseasesContainer}>
        <Text style={styles.sectionTitle}>Disease Breakdown</Text>
        
        {monitoringData.map((data, index) => (
          <TouchableOpacity key={index} style={styles.diseaseCard}>
            <View style={styles.diseaseHeader}>
              <View style={styles.diseaseLeft}>
                <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(data.risk) }]} />
                <Text style={styles.diseaseName}>{data.disease}</Text>
              </View>
              <View style={styles.diseaseRight}>
                <View style={styles.trendContainer}>
                  {getTrendIcon(data.trend)}
                  <Text style={[styles.changeText, { color: getTrendColor(data.trend) }]}>
                    {data.change > 0 ? '+' : ''}{data.change}%
                  </Text>
                </View>
              </View>
            </View>
            
            <View style={styles.diseaseStats}>
              <Text style={styles.casesText}>{data.cases} cases</Text>
              <Text style={[styles.riskText, { color: getRiskColor(data.risk) }]}>
                {data.risk.toUpperCase()} RISK
              </Text>
            </View>
            
            <View style={styles.areasContainer}>
              <Text style={styles.areasLabel}>Affected Areas:</Text>
              <Text style={styles.areasText}>{data.areas.join(', ')}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Prevention Banner */}
      <TouchableOpacity style={styles.preventionBanner}>
        <View style={styles.preventionIcon}>
          <Droplets size={24} color="#2563EB" />
        </View>
        <View style={styles.preventionContent}>
          <Text style={styles.preventionTitle}>Prevention Guidelines</Text>
          <Text style={styles.preventionText}>
            Learn how to prevent water-borne diseases in your area
          </Text>
        </View>
        <View style={styles.preventionArrow}>
          <Text style={styles.preventionArrowText}>→</Text>
        </View>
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
  timeframeContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 16,
    padding: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  timeframeButtonActive: {
    backgroundColor: '#2563EB',
  },
  timeframeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  timeframeTextActive: {
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  diseasesContainer: {
    marginHorizontal: 24,
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  diseaseCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  diseaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  diseaseLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riskIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  diseaseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  diseaseRight: {
    alignItems: 'flex-end',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  diseaseStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  casesText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  riskText: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  areasContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  areasLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  areasText: {
    fontSize: 14,
    color: '#374151',
  },
  preventionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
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
  preventionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  preventionContent: {
    flex: 1,
  },
  preventionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  preventionText: {
    fontSize: 14,
    color: '#6B7280',
  },
  preventionArrow: {
    padding: 8,
  },
  preventionArrowText: {
    fontSize: 18,
    color: '#2563EB',
    fontWeight: 'bold',
  },
});