import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ScheduleItem {
  id: string;
  time: string;
  medicines: Array<{
    name: string;
    dosage: string;
    taken: boolean;
  }>;
}

interface ScheduleCardProps {
  item: ScheduleItem;
  onToggleMedicine: (itemId: string, medicineIndex: number) => void;
}

const ScheduleCard: React.FC<ScheduleCardProps> = ({ item, onToggleMedicine }) => (
  <View style={styles.scheduleCard}>
    <View style={styles.timeContainer}>
      <Text style={styles.timeText}>{item.time}</Text>
    </View>
    <View style={styles.medicinesContainer}>
      {item.medicines.map((medicine, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.medicineItem,
            medicine.taken && styles.medicineItemTaken,
          ]}
          onPress={() => onToggleMedicine(item.id, index)}
        >
          <View style={styles.medicineInfo}>
            <Text
              style={[
                styles.medicineName,
                medicine.taken && styles.medicineNameTaken,
              ]}
            >
              {medicine.name}
            </Text>
            <Text
              style={[
                styles.medicineDosage,
                medicine.taken && styles.medicineDosageTaken,
              ]}
            >
              {medicine.dosage}
            </Text>
          </View>
          <View style={styles.checkContainer}>
            <Ionicons
              name={medicine.taken ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={medicine.taken ? '#27ae60' : '#bdc3c7'}
            />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

const ScheduleScreen: React.FC = () => {
  const [schedule, setSchedule] = React.useState<ScheduleItem[]>([
    {
      id: '1',
      time: '8:00 AM',
      medicines: [
        { name: 'Vitamin D', dosage: '1000 IU', taken: true },
        { name: 'Omega-3', dosage: '500mg', taken: true },
      ],
    },
    {
      id: '2',
      time: '2:00 PM',
      medicines: [
        { name: 'Calcium', dosage: '600mg', taken: false },
      ],
    },
    {
      id: '3',
      time: '6:00 PM',
      medicines: [
        { name: 'Omega-3', dosage: '500mg', taken: false },
        { name: 'Magnesium', dosage: '200mg', taken: false },
      ],
    },
  ]);

  const handleToggleMedicine = (itemId: string, medicineIndex: number): void => {
    setSchedule(prevSchedule =>
      prevSchedule.map(item =>
        item.id === itemId
          ? {
              ...item,
              medicines: item.medicines.map((medicine, index) =>
                index === medicineIndex
                  ? { ...medicine, taken: !medicine.taken }
                  : medicine
              ),
            }
          : item
      )
    );
  };

  const getTodayStats = () => {
    const allMedicines = schedule.flatMap(item => item.medicines);
    const totalMedicines = allMedicines.length;
    const takenMedicines = allMedicines.filter(med => med.taken).length;
    
    return {
      total: totalMedicines,
      taken: takenMedicines,
      remaining: totalMedicines - takenMedicines,
    };
  };

  const stats = getTodayStats();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Schedule</Text>
        <Text style={styles.date}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{stats.taken}</Text>
          <Text style={styles.statLabel}>Taken</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{stats.remaining}</Text>
          <Text style={styles.statLabel}>Remaining</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {schedule.map((item) => (
          <ScheduleCard
            key={item.id}
            item={item}
            onToggleMedicine={handleToggleMedicine}
          />
        ))}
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
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scheduleCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  timeContainer: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  medicinesContainer: {
    padding: 15,
  },
  medicineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  medicineItemTaken: {
    opacity: 0.6,
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
    marginBottom: 2,
  },
  medicineNameTaken: {
    textDecorationLine: 'line-through',
    color: '#7f8c8d',
  },
  medicineDosage: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  medicineDosageTaken: {
    textDecorationLine: 'line-through',
  },
  checkContainer: {
    padding: 5,
  },
});

export default ScheduleScreen;