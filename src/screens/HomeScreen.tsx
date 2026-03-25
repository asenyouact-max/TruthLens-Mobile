import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TruthLens</Text>
        <Text style={styles.subtitle}>AI-powered deception & deepfake analysis</Text>
      </View>

      <View style={styles.cards}>
        <TouchableOpacity
          style={[styles.card, styles.cardLive]}
          onPress={() => navigation.navigate('Live')}
        >
          <Text style={styles.cardIcon}>⬤</Text>
          <Text style={styles.cardTitle}>Live Analysis</Text>
          <Text style={styles.cardDesc}>Real-time camera analysis via WebSocket</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardUpload]}
          onPress={() => navigation.navigate('Upload')}
        >
          <Text style={styles.cardIcon}>↑</Text>
          <Text style={styles.cardTitle}>Upload Video</Text>
          <Text style={styles.cardDesc}>Analyze a recorded video file</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardHistory]}
          onPress={() => navigation.navigate('History')}
        >
          <Text style={styles.cardIcon}>≡</Text>
          <Text style={styles.cardTitle}>History</Text>
          <Text style={styles.cardDesc}>Past sessions and reports</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.disclaimer}>
        For informational use only. Scores are probabilistic, not definitive.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#0f0f14' },
  header: { marginTop: 40, marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '700', color: '#ffffff', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#8b8b9e', marginTop: 6 },
  cards: { gap: 16 },
  card: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
  },
  cardLive: { backgroundColor: '#1a1a2e', borderColor: '#e24b4a33' },
  cardUpload: { backgroundColor: '#1a1a2e', borderColor: '#378add33' },
  cardHistory: { backgroundColor: '#1a1a2e', borderColor: '#534ab733' },
  cardIcon: { fontSize: 24, marginBottom: 12, color: '#ffffff' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#ffffff', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#8b8b9e' },
  disclaimer: { position: 'absolute', bottom: 32, left: 24, right: 24, textAlign: 'center', fontSize: 11, color: '#555566' },
});
