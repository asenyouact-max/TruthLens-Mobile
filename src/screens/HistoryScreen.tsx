import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator, RefreshControl
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_BASE } from '../config';

export default function HistoryScreen() {
  const navigation = useNavigation<any>();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // For demo/dev purposes, we'll use a hardcoded device_id or fetch from storage
  const deviceId = 'dev-device-001';

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/v1/sessions/history/${deviceId}`);
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchHistory();
  };

  const renderItem = ({ item }: any) => {
    const date = new Date(item.created_at).toLocaleDateString();
    const isAI = item.is_ai_generated;
    const score = isAI ? item.ai_confidence : item.deception_score;

    return (
      <TouchableOpacity
        style={styles.sessionCard}
        onPress={() => navigation.navigate('Result', { result: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.dateText}>{date}</Text>
          <View style={[styles.typeBadge, { backgroundColor: isAI ? '#3A0A0A' : '#1B3A1B' }]}>
            <Text style={[styles.typeText, { color: isAI ? '#F44336' : '#4CAF50' }]}>
              {isAI ? 'AI Detection' : 'Deception'}
            </Text>
          </View>
        </View>
        
        <View style={styles.cardBody}>
          <Text style={styles.scoreText}>{(score * 100).toFixed(0)}%</Text>
          <Text style={styles.verdictText} numberOfLines={2}>
            {item.explanation || 'No explanation available'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#7C6FFE" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.session_id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#7C6FFE" />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No analysis history found</Text>
            <TouchableOpacity 
              style={styles.emptyBtn}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.emptyBtnText}>Start your first analysis</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F0F' },
  listContent: { padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F0F0F' },
  sessionCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateText: { color: '#666', fontSize: 12 },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  cardBody: { flexDirection: 'row', alignItems: 'center' },
  scoreText: { fontSize: 28, fontWeight: '700', color: '#FFF', marginRight: 16, width: 70 },
  verdictText: { flex: 1, color: '#AAA', fontSize: 13, lineHeight: 18 },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#555', fontSize: 16, marginBottom: 20 },
  emptyBtn: { backgroundColor: '#7C6FFE', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  emptyBtnText: { color: '#FFF', fontWeight: '600' },
});
