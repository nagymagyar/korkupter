import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');
const PI = Math.PI;

// Inlined CylinderCalculator function
function CylinderCalculator(radius, height) {
  if (radius < 0 || height < 0) {
    throw new Error('Értékek nem lehetnek negatívak!');
  }
  const volume = PI * Math.pow(radius, 2) * height;
  return Math.round(volume * 100) / 100;
}

// Inlined styles from AppStyles.js
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    maxWidth: 400,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  cim: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'navy',
  },
  body: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cimKis: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    fontSize: 16,
    borderRadius: 5,
    backgroundColor: '#fafafa',
  },
  gomb: {
    backgroundColor: 'navy',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  gombText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  eredmeny: {
    padding: 15,
    backgroundColor: '#e8f4f8',
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
    minHeight: 50,
    justifyContent: 'center',
  },
  eredmenyNeutral: {
    color: '#666',
  },
  eredmenySuccess: {
    color: 'green',
  },
  eredmenyError: {
    color: 'red',
  },
  formula: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#666',
    fontSize: 14,
  },
  footer: {
    marginTop: 20,
    paddingTop: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  footerText: {
    fontSize: 12,
    color: 'gray',
  },
});

// Main App component - Complete standalone cylinder volume calculator
export default function App() {
  const [suger, setSuger] = useState('');
  const [magassag, setMagassag] = useState('');
  const [eredmeny, setEredmeny] = useState('Adja meg az értékeket!');
  const [szin, setSzin] = useState('#666'); // Neutral color

  const szamol = () => {
    const r = parseFloat(suger);
    const h = parseFloat(magassag);
    try {
      if (isNaN(r) || isNaN(h)) {
        throw new Error('Adj meg érvényes számokat!');
      }
      const volumen = CylinderCalculator(r, h);
      setEredmeny(`${volumen} cm³`);
      setSzin('green');
    } catch (error) {
      setEredmeny(error.message);
      setSzin('red');
    }
  };

  const handleKeyPress = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      szamol();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.cim}>Henger térfogat számító</Text>
        </View>

        {/* Body */}
        <View style={styles.body}>
          <Text style={styles.cimKis}>Sugár (r):</Text>
          <TextInput
            style={styles.input}
            value={suger}
            onChangeText={setSuger}
            keyboardType="numeric"
            placeholder="pl. 5.0"
            onSubmitEditing={handleKeyPress}
          />
          <Text style={styles.cimKis}>Magasság (h):</Text>
          <TextInput
            style={styles.input}
            value={magassag}
            onChangeText={setMagassag}
            keyboardType="numeric"
            placeholder="pl. 10.0"
            onSubmitEditing={handleKeyPress}
          />
          <TouchableOpacity style={styles.gomb} onPress={szamol}>
            <Text style={styles.gombText}>Számol</Text>
          </TouchableOpacity>
          <View style={styles.eredmeny}>
            <Text style={{ color: szin, fontSize: 18 }}>{eredmeny}</Text>
          </View>
          <Text style={styles.formula}>V = π r² h</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Zsitnyák Ádám - SZOFT N/2 - 2026.03.24</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

