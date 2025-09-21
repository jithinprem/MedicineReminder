import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ScheduleScreen = () => {
  const [selectedDate] = useState(new Date());
  const [schedule] = useState([
    {
      id: '1',
      time: '8:00 AM',
      medicines: [
        { name: 'Omega-3', dosage: '500mg', taken: true },
      ],
    },
    {
      id: '2',
      time: '9:00 AM',
      medicines: [
        { name: 'Aspirin', dosage: '81mg', taken: true },
      ],
    },
    {
      id: '3',
      time: '2:00 PM',
      medicines: [
        { name: 'Vitamin D', dosage: '1000 IU', taken: false },
      ],
    },
    {
      id: '4',
      time: '8:00 PM',
      medicines: [
        { name: 'Omega-3', dosage: '500mg', taken: false },
      ],
    },
  ]);

  const formatDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const renderScheduleItem = ({ item }) => (
    <View style={styles.scheduleCard}>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{item.time}</Text>
        <View style={[
          styles.timeIndicator, 
          { backgroundColor: item.medicines.every(m => m.taken) ? '#27ae60' : '#e67e22' }
        ]} />
      </View>
      <View style={styles.medicinesContainer}>
        {item.medicines.map((medicine, index) => (
          <View key={index} style={styles.medicineItem}>
            <View style={styles.medicineInfo}>
              <Text style={styles.medicineName}>{medicine.name}</Text>
              <Text style={styles.medicineDosage}>{medicine.dosage}</Text>
            </View>
            <TouchableOpacity 
              style={[
                styles.statusButton,
                { backgroundColor: medicine.taken ? '#27ae60' : '#e74c3c' }
              ]}
            >
              <Ionicons 
                name={medicine.taken ? 'checkmark' : 'close'} 
                size={16} 
                color="#fff" 
              />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );

  const getTodayStats = () => {
    const allMedicines = schedule.flatMap(item => item.medicines);
    const taken = allMedicines.filter(m => m.taken).length;
    const total = allMedicines.length;
    return { taken, total, percentage: Math.round((taken / total) * 100) };
  };

  const stats = getTodayStats();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Schedule</Text>
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
        </View>
        <TouchableOpacity style={styles.calendarButton}>
          <Ionicons name="calendar-outline" size={24} color="#3498db" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.progressCard}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressTitle}>Today's Progress</Text>
            <Text style={styles.progressText}>
              {stats.taken} of {stats.total} medicines taken
            </Text>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercentage}>{stats.percentage}%</Text>
          </View>
        </View>

        <FlatList
          data={schedule}
          renderItem={renderScheduleItem}
          keyExtractor={(item) => item.id}
          style={styles.scheduleList}
          scrollEnabled={false}
        />

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="add-circle-outline" size={24} color="#3498db" />
            <Text style={styles.actionButtonText}>Add Reminder</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="settings-outline" size={24} color="#3498db" />
            <Text style={styles.actionButtonText}>Settings</Text>
          </TouchableOpacity>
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
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  dateText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  calendarButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  progressCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  scheduleList: {
    flex: 1,
  },
  scheduleCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timeContainer: {
    alignItems: 'center',
    marginRight: 15,
    minWidth: 80,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  timeIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  medicinesContainer: {
    flex: 1,
  },
  medicineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
  },
  medicineDosage: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 2,
  },
  statusButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#3498db',
    marginLeft: 8,
    fontWeight: '500',
  },
});

export default ScheduleScreen;