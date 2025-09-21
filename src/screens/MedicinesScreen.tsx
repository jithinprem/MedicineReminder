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

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  nextDose: string;
  color: string;
}

interface MedicineCardProps {
  medicine: Medicine;
  onEdit: (medicine: Medicine) => void;
  onDelete: (id: string) => void;
}

const MedicineCard: React.FC<MedicineCardProps> = ({ medicine, onEdit, onDelete }) => (
  <View style={[styles.medicineCard, { borderLeftColor: medicine.color }]}>
    <View style={styles.medicineInfo}>
      <Text style={styles.medicineName}>{medicine.name}</Text>
      <Text style={styles.medicineDosage}>{medicine.dosage}</Text>
      <Text style={styles.medicineFrequency}>{medicine.frequency}</Text>
      <Text style={styles.nextDose}>Next: {medicine.nextDose}</Text>
    </View>
    <View style={styles.medicineActions}>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onEdit(medicine)}
      >
        <Ionicons name="create-outline" size={20} color="#3498db" />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onDelete(medicine.id)}
      >
        <Ionicons name="trash-outline" size={20} color="#e74c3c" />
      </TouchableOpacity>
    </View>
  </View>
);

const MedicinesScreen: React.FC = () => {
  const medicines: Medicine[] = [
    {
      id: '1',
      name: 'Vitamin D',
      dosage: '1000 IU',
      frequency: 'Once daily',
      nextDose: '2:00 PM',
      color: '#3498db',
    },
    {
      id: '2',
      name: 'Omega-3',
      dosage: '500mg',
      frequency: 'Twice daily',
      nextDose: '6:00 PM',
      color: '#27ae60',
    },
    {
      id: '3',
      name: 'Calcium',
      dosage: '600mg',
      frequency: 'With meals',
      nextDose: '7:00 PM',
      color: '#f39c12',
    },
  ];

  const handleAddMedicine = (): void => {
    console.log('Add new medicine');
  };

  const handleEditMedicine = (medicine: Medicine): void => {
    console.log('Edit medicine:', medicine.name);
  };

  const handleDeleteMedicine = (id: string): void => {
    console.log('Delete medicine:', id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Medicines</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddMedicine}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {medicines.map((medicine) => (
          <MedicineCard
            key={medicine.id}
            medicine={medicine}
            onEdit={handleEditMedicine}
            onDelete={handleDeleteMedicine}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  addButton: {
    backgroundColor: '#3498db',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  medicineCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  medicineDosage: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  medicineFrequency: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  nextDose: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '500',
  },
  medicineActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
});

export default MedicinesScreen;