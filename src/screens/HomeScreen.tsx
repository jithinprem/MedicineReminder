import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

interface QuickStatProps {
  title: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const QuickStat: React.FC<QuickStatProps> = ({ title, value, icon, color }) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <View style={styles.statHeader}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={styles.statTitle}>{title}</Text>
    </View>
    <Text style={styles.statValue}>{value}</Text>
  </View>
);

interface ActionButtonProps {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  onPress: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ title, subtitle, icon, color, onPress }) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <View style={[styles.actionIcon, { backgroundColor: color + '20' }]}>
      <Ionicons name={icon} size={28} color={color} />
    </View>
    <View style={styles.actionText}>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#bdc3c7" />
  </TouchableOpacity>
);

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();

  const handleAddMedicine = (): void => {
    // Navigate to add medicine screen
    console.log('Add medicine pressed');
  };

  const handleViewSchedule = (): void => {
    // Navigate to schedule screen
    console.log('View schedule pressed');
  };

  const handleTakeMedicine = (): void => {
    // Handle medicine taking
    console.log('Take medicine pressed');
  };

  const handleViewMedicines = (): void => {
    // Navigate to medicines list
    console.log('View medicines pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>{user?.name || 'User'}</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>

        {/* Today's Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <View style={styles.statsContainer}>
            <QuickStat
              title="Total Medicines"
              value="5"
              icon="medical"
              color="#3498db"
            />
            <QuickStat
              title="Completed"
              value="3"
              icon="checkmark-circle"
              color="#27ae60"
            />
            <QuickStat
              title="Pending"
              value="2"
              icon="time"
              color="#f39c12"
            />
            <QuickStat
              title="Missed"
              value="0"
              icon="close-circle"
              color="#e74c3c"
            />
          </View>
        </View>

        {/* Next Medicine */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next Medicine</Text>
          <View style={styles.nextMedicineCard}>
            <View style={styles.nextMedicineInfo}>
              <Text style={styles.medicineName}>Vitamin D</Text>
              <Text style={styles.medicineTime}>2:00 PM</Text>
              <Text style={styles.medicineNote}>Take with food</Text>
            </View>
            <TouchableOpacity style={styles.takeButton} onPress={handleTakeMedicine}>
              <Text style={styles.takeButtonText}>Take Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <ActionButton
            title="Add Medicine"
            subtitle="Add a new medication to your list"
            icon="add-circle"
            color="#3498db"
            onPress={handleAddMedicine}
          />
          <ActionButton
            title="View Schedule"
            subtitle="See your daily medication schedule"
            icon="calendar"
            color="#9b59b6"
            onPress={handleViewSchedule}
          />
          <ActionButton
            title="All Medicines"
            subtitle="Manage your medicine list"
            icon="list"
            color="#27ae60"
            onPress={handleViewMedicines}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  logoutButton: {
    padding: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    width: (width - 60) / 2,
    marginBottom: 10,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginLeft: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  nextMedicineCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  nextMedicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  medicineTime: {
    fontSize: 16,
    color: '#3498db',
    marginBottom: 2,
  },
  medicineNote: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  takeButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  takeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  actionButton: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});

export default HomeScreen;