import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
import { API_WS_URL } from '../services/api';

const { width } = Dimensions.get('window');

interface LiveResult {
  deception_score: number;
  ai_score: number;
  facial: { micro_expression: number; gaze_aversion: number; lip_compression: number };
  alert?: string;
}

export default function LiveAnalysisScreen({ navigation }: any) {
  const device = useCameraDevice('front');
  const ws = useRef<WebSocket | null>(null);
  const sessionId = useRef(`live_${Date.now()}`);

  const [isRecording, setIsRecording] = useState(false);
  const [result, setResult] = useState<LiveResult | null>(null);
  const [alert, setAlert] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    Camera.requestCameraPermission().then(p => setHasPermission(p === 'granted'));
    return () => ws.current?.close();
  }, []);

  const connectWS = useCallback(() => {
    const socket = new WebSocket(`${API_WS_URL}/live/${sessionId.current}`);
    socket.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.type === 'result') {
        setResult(msg);
        if (msg.alert) setAlert(msg.alert);
        else setAlert(null);
      } else if (msg.type === 'summary') {
        navigation.navigate('Result', { summary: msg });
      }
    };
    socket.onerror = (e) => console.error('WS error', e);
    ws.current = socket;
  }, []);

  const startAnalysis = useCallback(() => {
    connectWS();
    setIsRecording(true);
  }, [connectWS]);

  const stopAnalysis = useCallback(() => {
    ws.current?.send(JSON.stringify({ type: 'end' }));
    setIsRecording(false);
  }, []);

  const sendFrame = useCallback((frameB64: string) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: 'frame', frame: frameB64 }));
    }
  }, []);

  const scoreColor = (s: number) =>
    s < 0.3 ? '#1D9E75' : s < 0.6 ? '#EF9F27' : '#E24B4A';

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.permText}>Camera permission required</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {device && (
        <Camera
          style={styles.camera}
          device={device}
          isActive={true}
        />
      )}

      {/* Overlay */}
      <View style={styles.overlay}>
        {alert && (
          <View style={styles.alertBanner}>
            <Text style={styles.alertText}>{alert}</Text>
          </View>
        )}

        {result && (
          <View style={styles.scorePanel}>
            <View style={styles.scoreRow}>
              <Text style={styles.scoreLabel}>Deception</Text>
              <Text style={[styles.scoreValue, { color: scoreColor(result.deception_score) }]}>
                {Math.round(result.deception_score * 100)}%
              </Text>
            </View>
            <View style={styles.scoreRow}>
              <Text style={styles.scoreLabel}>AI video</Text>
              <Text style={[styles.scoreValue, { color: scoreColor(result.ai_score) }]}>
                {Math.round(result.ai_score * 100)}%
              </Text>
            </View>
            <View style={styles.divider} />
            <SignalBar label="Micro-expr" value={result.facial.micro_expression} />
            <SignalBar label="Gaze" value={result.facial.gaze_aversion} />
            <SignalBar label="Lip press" value={result.facial.lip_compression} />
          </View>
        )}

        <TouchableOpacity
          style={[styles.btn, isRecording ? styles.btnStop : styles.btnStart]}
          onPress={isRecording ? stopAnalysis : startAnalysis}
        >
          <Text style={styles.btnText}>{isRecording ? 'Stop' : 'Start Analysis'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SignalBar({ label, value }: { label: string; value: number }) {
  const color = value < 0.3 ? '#1D9E75' : value < 0.6 ? '#EF9F27' : '#E24B4A';
  return (
    <View style={{ marginBottom: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
        <Text style={{ color: '#8b8b9e', fontSize: 11 }}>{label}</Text>
        <Text style={{ color, fontSize: 11 }}>{Math.round(value * 100)}%</Text>
      </View>
      <View style={{ height: 3, backgroundColor: '#2a2a3e', borderRadius: 2 }}>
        <View style={{ height: 3, width: `${value * 100}%`, backgroundColor: color, borderRadius: 2 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f14' },
  permText: { color: '#8b8b9e', fontSize: 16 },
  alertBanner: {
    backgroundColor: '#E24B4A22', borderColor: '#E24B4A', borderWidth: 1,
    borderRadius: 8, padding: 12, marginBottom: 12,
  },
  alertText: { color: '#E24B4A', fontWeight: '600', textAlign: 'center' },
  scorePanel: {
    backgroundColor: 'rgba(15,15,20,0.92)', borderRadius: 16,
    padding: 16, marginBottom: 16,
  },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  scoreLabel: { color: '#8b8b9e', fontSize: 14 },
  scoreValue: { fontSize: 22, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#2a2a3e', marginVertical: 10 },
  btn: { borderRadius: 14, padding: 18, alignItems: 'center' },
  btnStart: { backgroundColor: '#378add' },
  btnStop: { backgroundColor: '#E24B4A' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
