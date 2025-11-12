import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Droplets, Shield, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle } from 'lucide-react-native';

interface PreventionTip {
  id: string;
  title: string;
  description: string;
  category: 'water' | 'food' | 'hygiene' | 'general';
  priority: 'high' | 'medium' | 'low';
}

export default function PreventionTips() {
  const tips: PreventionTip[] = [
    {
      id: '1',
      title: 'Drink Safe Water',
      description: 'Always drink boiled, bottled, or properly treated water. Avoid tap water and ice cubes from unknown sources.',
      category: 'water',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Wash Hands Frequently',
      description: 'Wash hands with soap and clean water for at least 20 seconds, especially before eating and after using the toilet.',
      category: 'hygiene',
      priority: 'high'
    },
    {
      id: '3',
      title: 'Eat Hot, Cooked Food',
      description: 'Consume food that is freshly cooked and served hot. Avoid street food and raw vegetables in high-risk areas.',
      category: 'food',
      priority: 'high'
    },
    {
      id: '4',
      title: 'Use Water Purification Tablets',
      description: 'When clean water is not available, use water purification tablets or boil water for at least 1 minute.',
      category: 'water',
      priority: 'medium'
    },
    {
      id: '5',
      title: 'Maintain Personal Hygiene',
      description: 'Keep yourself clean, trim nails regularly, and avoid touching your face with unwashed hands.',
      category: 'hygiene',
      priority: 'medium'
    },
    {
      id: '6',
      title: 'Avoid Contaminated Areas',
      description: 'Stay away from areas with poor sanitation, stagnant water, and overcrowded places during outbreaks.',
      category: 'general',
      priority: 'medium'
    },
    {
      id: '7',
      title: 'Store Food Properly',
      description: 'Keep food covered, refrigerated when possible, and consume within safe time limits.',
      category: 'food',
      priority: 'low'
    },
    {
      id: '8',
      title: 'Use Oral Rehydration Solution',
      description: 'In case of diarrhea, use ORS to prevent dehydration. Seek medical help if symptoms persist.',
      category: 'general',
      priority: 'high'
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'water': return <Droplets size={20} color="#3B82F6" />;
      case 'food': return <Shield size={20} color="#10B981" />;
      case 'hygiene': return <CheckCircle size={20} color="#8B5CF6" />;
      case 'general': return <AlertTriangle size={20} color="#F59E0B" />;
      default: return <Shield size={20} color="#6B7280" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#DC2626';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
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
        <Text style={styles.title}>Prevention Tips</Text>
        <Text style={styles.subtitle}>Essential guidelines to prevent water-borne diseases</Text>
      </View>

      <View style={styles.tipsContainer}>
        {tips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <View style={styles.tipLeft}>
                {getCategoryIcon(tip.category)}
                <Text style={styles.tipTitle}>{tip.title}</Text>
              </View>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(tip.priority) + '20' }]}>
                <Text style={[styles.priorityText, { color: getPriorityColor(tip.priority) }]}>
                  {tip.priority.toUpperCase()}
                </Text>
              </View>
            </View>
            <Text style={styles.tipDescription}>{tip.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.emergencyContainer}>
        <Text style={styles.emergencyTitle}>Emergency Contact</Text>
        <Text style={styles.emergencyText}>
          If you experience severe symptoms like persistent vomiting, high fever, or severe dehydration, contact emergency services immediately.
        </Text>
        <TouchableOpacity style={styles.emergencyButton}>
          <Text style={styles.emergencyButtonText}>Call Emergency: 102</Text>
        </TouchableOpacity>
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
  tipsContainer: {
    padding: 24,
    paddingBottom: 100,
  },
  tipCard: {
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
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  tipDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  emergencyContainer: {
    backgroundColor: '#FEF2F2',
    margin: 24,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: '#991B1B',
    lineHeight: 20,
    marginBottom: 16,
  },
  emergencyButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});