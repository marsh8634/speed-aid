import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { MapPin, Droplet, TriangleAlert as AlertTriangle, Filter, Maximize2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface RiskArea {
  id: string;
  name: string;
  state: string;
  riskLevel: 'low' | 'moderate' | 'high';
  rainfall: number;
  cases: number;
  population: number;
  coordinates: { lat: number; lng: number };
}

export default function MapScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedArea, setSelectedArea] = useState<RiskArea | null>(null);

  const riskAreas: RiskArea[] = [
    {
      id: '1',
      name: 'Delhi',
      state: 'Delhi',
      riskLevel: 'high',
      rainfall: 78,
      cases: 156,
      population: 32000000,
      coordinates: { lat: 28.6139, lng: 77.2090 }
    },
    {
      id: '2',
      name: 'Gurgaon',
      state: 'Haryana',
      riskLevel: 'high',
      rainfall: 65,
      cases: 89,
      population: 1500000,
      coordinates: { lat: 28.4595, lng: 77.0266 }
    },
    {
      id: '3',
      name: 'Noida',
      state: 'Uttar Pradesh',
      riskLevel: 'moderate',
      rainfall: 42,
      cases: 67,
      population: 800000,
      coordinates: { lat: 28.5355, lng: 77.3910 }
    },
    {
      id: '4',
      name: 'Faridabad',
      state: 'Haryana',
      riskLevel: 'moderate',
      rainfall: 38,
      cases: 34,
      population: 1200000,
      coordinates: { lat: 28.4089, lng: 77.3178 }
    },
    {
      id: '5',
      name: 'Chandigarh',
      state: 'Punjab',
      riskLevel: 'low',
      rainfall: 25,
      cases: 23,
      population: 1200000,
      coordinates: { lat: 30.7333, lng: 76.7794 }
    },
    {
      id: '6',
      name: 'Ludhiana',
      state: 'Punjab',
      riskLevel: 'low',
      rainfall: 28,
      cases: 18,
      population: 1800000,
      coordinates: { lat: 30.9010, lng: 75.8573 }
    },
    {
      id: '7',
      name: 'Meerut',
      state: 'Uttar Pradesh',
      riskLevel: 'moderate',
      rainfall: 45,
      cases: 45,
      population: 1700000,
      coordinates: { lat: 28.9845, lng: 77.7064 }
    },
    {
      id: '8',
      name: 'Jaipur',
      state: 'Rajasthan',
      riskLevel: 'moderate',
      rainfall: 52,
      cases: 78,
      population: 3500000,
      coordinates: { lat: 26.9124, lng: 75.7873 }
    }
  ];

  const filters = [
    { key: 'all', label: 'All Areas', count: riskAreas.length },
    { key: 'high', label: 'High Risk', count: riskAreas.filter(a => a.riskLevel === 'high').length },
    { key: 'moderate', label: 'Moderate Risk', count: riskAreas.filter(a => a.riskLevel === 'moderate').length },
    { key: 'low', label: 'Low Risk', count: riskAreas.filter(a => a.riskLevel === 'low').length }
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return '#10B981';
      case 'moderate': return '#F59E0B';
      case 'high': return '#DC2626';
      default: return '#6B7280';
    }
  };

  const filteredAreas = selectedFilter === 'all' 
    ? riskAreas 
    : riskAreas.filter(area => area.riskLevel === selectedFilter);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Risk Map</Text>
        <Text style={styles.subtitle}>Water-borne disease risk across Northern India</Text>
        <TouchableOpacity style={styles.expandButton}>
          <Maximize2 size={20} color="#2563EB" />
          <Text style={styles.expandText}>View Full Map</Text>
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <MapPin size={48} color="#6B7280" />
          <Text style={styles.mapPlaceholderText}>Interactive Map View</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Tap areas below to see detailed information
          </Text>
        </View>
        
        {/* Risk Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#DC2626' }]} />
            <Text style={styles.legendText}>High Risk</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
            <Text style={styles.legendText}>Moderate</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
            <Text style={styles.legendText}>Low Risk</Text>
          </View>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterButton,
                selectedFilter === filter.key && styles.filterButtonActive
              ]}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter.key && styles.filterTextActive
              ]}>
                {filter.label} ({filter.count})
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Areas List */}
      <View style={styles.areasContainer}>
        <Text style={styles.sectionTitle}>Risk Areas</Text>
        
        {filteredAreas.map((area) => (
          <TouchableOpacity 
            key={area.id} 
            style={[
              styles.areaCard,
              selectedArea?.id === area.id && styles.areaCardSelected
            ]}
            onPress={() => setSelectedArea(selectedArea?.id === area.id ? null : area)}
          >
            <View style={styles.areaHeader}>
              <View style={styles.areaLeft}>
                <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(area.riskLevel) }]} />
                <View>
                  <Text style={styles.areaName}>{area.name}</Text>
                  <Text style={styles.areaState}>{area.state}</Text>
                </View>
              </View>
              <View style={styles.areaRight}>
                <Text style={[styles.riskLevel, { color: getRiskColor(area.riskLevel) }]}>
                  {area.riskLevel.toUpperCase()}
                </Text>
              </View>
            </View>
            
            <View style={styles.areaStats}>
              <View style={styles.statItem}>
                <Droplet size={16} color="#3B82F6" />
                <Text style={styles.statValue}>{area.rainfall}mm</Text>
                <Text style={styles.statLabel}>Rainfall</Text>
              </View>
              <View style={styles.statItem}>
                <AlertTriangle size={16} color="#EF4444" />
                <Text style={styles.statValue}>{area.cases}</Text>
                <Text style={styles.statLabel}>Cases</Text>
              </View>
              <View style={styles.statItem}>
                <MapPin size={16} color="#10B981" />
                <Text style={styles.statValue}>{(area.population / 1000000).toFixed(1)}M</Text>
                <Text style={styles.statLabel}>Population</Text>
              </View>
            </View>
            
            {selectedArea?.id === area.id && (
              <View style={styles.expandedInfo}>
                <View style={styles.expandedStats}>
                  <Text style={styles.expandedTitle}>Detailed Information</Text>
                  <View style={styles.expandedRow}>
                    <Text style={styles.expandedLabel}>Coordinates:</Text>
                    <Text style={styles.expandedValue}>
                      {area.coordinates.lat.toFixed(4)}, {area.coordinates.lng.toFixed(4)}
                    </Text>
                  </View>
                  <View style={styles.expandedRow}>
                    <Text style={styles.expandedLabel}>Risk Factors:</Text>
                    <Text style={styles.expandedValue}>
                      High rainfall, urban density, water infrastructure
                    </Text>
                  </View>
                  <View style={styles.expandedRow}>
                    <Text style={styles.expandedLabel}>Last Updated:</Text>
                    <Text style={styles.expandedValue}>2 hours ago</Text>
                  </View>
                </View>
                
                <TouchableOpacity style={styles.viewDetailsButton}>
                  <Text style={styles.viewDetailsText}>View Prevention Guidelines</Text>
                </TouchableOpacity>
              </View>
            )}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EBF4FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  expandText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  mapContainer: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  mapPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    margin: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  mapPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 16,
    gap: 24,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  filtersContainer: {
    marginHorizontal: 24,
    marginBottom: 16,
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
  areasContainer: {
    marginHorizontal: 24,
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  areaCard: {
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
  areaCardSelected: {
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  areaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  areaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riskIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  areaName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  areaState: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  areaRight: {
    alignItems: 'flex-end',
  },
  riskLevel: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  areaStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  expandedInfo: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  expandedStats: {
    marginBottom: 16,
  },
  expandedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  expandedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  expandedLabel: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  expandedValue: {
    fontSize: 14,
    color: '#111827',
    flex: 2,
    textAlign: 'right',
  },
  viewDetailsButton: {
    backgroundColor: '#EBF4FF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewDetailsText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '500',
  },
});