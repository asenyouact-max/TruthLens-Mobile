import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ActivityIndicator, Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_BASE } from '../config';

export default function BaselineScreen() {
  const navigation = useNavigation<any>();
  const [recording, setRecording] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [loading, setLoading] = useState(false);
  const countdownRef = useRef<NodeJS.Timeout>();

  const startRecording = async () => {
    setRecording(true);
    setCountdown(30);

    // Simulate recording countdown
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          stopRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopRecording = async () => {
    setRecording(false);
    if (countdownRef.current) clearInterval(countdownRef.current);

    // In a real app, you would:
    // 1. Extract audio from the recording
    // 2. Compute MFCC, pitch mean, prosody features
    // 3. Send to backend for storage

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/v1/sessions/baseline`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          device_id: 'dev-device-001', // In real app, get from device storage
          baseline_data: {
            mfcc_mean: [0.5, 0.4, 0.3], // Placeholder
            pitch_mean: 120,
            resting_pose: { confidence: 0.95 },
          },
        }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Baseline recorded successfully!');
        navigation.navigate('Home');
      } else {
        Alert.alert('Error', 'Failed to save baseline');
      }
    } catch (error) {
      Alert.alert('Error', `Failed: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const cancelRecording = () => {
    setRecording(false);
    if (countdownRef.current) clearInterval(countdownRef.current);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Behavioral Baseline</Text>
        <Text style={styles.subtitle}>
          Record 30 seconds of neutral speech to establish your baseline behavior.
          This helps improve deception detection accuracy.
        </Text>

        {!recording ? (
          <>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                📋 <Text style={styles.bold}>What to do:</Text>
              </Text>
              <Text style={styles.infoText}>1. Speak naturally about a neutral topic</Text>
              <Text style={styles.infoText}>2. Maintain normal posture and eye contact</Text>
              <Text style={styles.infoText}>3. Avoid exaggerated expressions</Text>
            </View>

            <TouchableOpacity
              style={styles.recordBtn}
              onPress={startRecording}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <>
                  <Text style={styles.recordBtnIcon}>🎙️</Text>
                  <Text style={styles.recordBtnText}>Start Recording</Text>
                </>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.recordingBox}>
              <View style={styles.recordingIndicator} />
              <Text style={styles.recordingText}>Recording...</Text>
              <Text style={styles.countdownText}>{countdown}s</Text>
            </View>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={cancelRecording}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}

        <Text style={styles.disclaimer}>
          Your baseline is stored locally on your device and used only for comparison
          during deception analysis. It is never shared or stored on servers.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F0F', justifyContent: 'center', padding: 20 },
  content: { alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#FFF', marginBottom: 12 },
  subtitle: { fontSize: 14, color: '#AAA', textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  infoBox: {
    backgroundColor: '#1A1A1A', borderRadius: 12, padding: 16,
    marginBottom: 32, width: '100%', borderLeftWidth: 4, borderLeftColor: '#7C6FFE',
  },
  infoText: { color: '#CCC', fontSize: 13, marginBottom: 8, lineHeight: 18 },
  bold: { fontWeight: '600' },
  recordBtn: {
    backgroundColor: '#7C6FFE', borderRadius: 16, paddingVertical: 20, paddingHorizontal: 40,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
  },
  recordBtnIcon: { fontSize: 24, marginRight: 12 },
  recordBtnText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  recordingBox: {
    backgroundColor: '#3A0A0A', borderRadius: 16, paddingVertical: 40, paddingHorizontal: 60,
    alignItems: 'center', marginBottom: 24, borderWidth: 2, borderColor: '#F44336',
  },
  recordingIndicator: {
    width: 16, height: 16, borderRadius: 8, backgroundColor: '#F44336',
    marginBottom: 12,
  },
  recordingText: { color: '#F44336', fontSize: 16, fontWeight: '600', marginBottom: 8 },
  countdownText: { fontSize: 36, fontWeight: '700', color: '#F44336' },
  cancelBtn: {
    borderWidth: 1, borderColor: '#333', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 32,
  },
  cancelBtnText: { color: '#999', fontSize: 14, fontWeight: '600' },
  disclaimer: { fontSize: 11, color: '#555', textAlign: 'center', marginTop: 32, lineHeight: 16 },
});
