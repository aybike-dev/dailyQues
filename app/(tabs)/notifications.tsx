import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useNotifications } from '@/hooks/useNotifications';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function NotificationSettingsScreen() {
  const colorScheme = useColorScheme();
  const {
    expoPushToken,
    isLoading,
    error,
    sendLocalNotification,
    scheduleDailyReminder,
    cancelAllNotifications,
  } = useNotifications();

  const [dailyReminder, setDailyReminder] = useState(true);
  const [reminderTime, setReminderTime] = useState({ hour: 9, minute: 0 });

  const handleDailyReminderToggle = async (value: boolean) => {
    setDailyReminder(value);
    
    if (value) {
      await scheduleDailyReminder(reminderTime.hour, reminderTime.minute);
      Alert.alert(
        'Başarılı',
        `Günlük hatırlatma ${reminderTime.hour}:${reminderTime.minute.toString().padStart(2, '0')} saatinde ayarlandı`
      );
    } else {
      await cancelAllNotifications();
      Alert.alert('Başarılı', 'Günlük hatırlatmalar kapatıldı');
    }
  };

  const handleTestNotification = async () => {
    await sendLocalNotification(
      '🎉 Test Bildirimi',
      'Push notification başarıyla çalışıyor!',
      { type: 'test' }
    );
    Alert.alert('Test', 'Test bildirimi gönderildi!');
  };

  const handleTimeChange = (hour: number) => {
    const newTime = { ...reminderTime, hour };
    setReminderTime(newTime);
    
    if (dailyReminder) {
      scheduleDailyReminder(newTime.hour, newTime.minute);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            📱 Bildirim Ayarları
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Günlük hatırlatmalar ve bildirimlerinizi yönetin
          </ThemedText>
        </View>

        {/* Push Token Status */}
        <View style={[styles.section, { backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb' }]}>
          <ThemedText style={styles.sectionTitle}>📡 Bağlantı Durumu</ThemedText>
          <View style={styles.statusContainer}>
            <View style={[
              styles.statusIndicator, 
              { backgroundColor: expoPushToken ? '#10b981' : '#ef4444' }
            ]} />
            <Text style={[
              styles.statusText,
              { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }
            ]}>
              {expoPushToken ? 'Bildirimler aktif' : 'Bildirimler kapalı'}
            </Text>
          </View>
          {error && (
            <Text style={styles.errorText}>Hata: {error}</Text>
          )}
        </View>

        {/* Daily Reminder Section */}
        <View style={[styles.section, { backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb' }]}>
          <ThemedText style={styles.sectionTitle}>⏰ Günlük Hatırlatma</ThemedText>
          
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[
                styles.settingTitle,
                { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }
              ]}>
                Günlük sorular hatırlatması
              </Text>
              <Text style={[
                styles.settingDescription,
                { color: colorScheme === 'dark' ? '#9ca3af' : '#6b7280' }
              ]}>
                Her gün belirli saatte hatırlatma alın
              </Text>
            </View>
            <Switch
              value={dailyReminder}
              onValueChange={handleDailyReminderToggle}
              trackColor={{ false: '#d1d5db', true: '#3b82f6' }}
              thumbColor={dailyReminder ? '#ffffff' : '#f4f3f4'}
            />
          </View>

          {dailyReminder && (
            <View style={styles.timeSelector}>
              <Text style={[
                styles.timeLabel,
                { color: colorScheme === 'dark' ? '#ffffff' : '#000000' }
              ]}>
                Hatırlatma Saati:
              </Text>
              <View style={styles.timeButtons}>
                {[8, 9, 10, 12, 18, 20].map((hour) => (
                  <TouchableOpacity
                    key={hour}
                    style={[
                      styles.timeButton,
                      reminderTime.hour === hour && styles.timeButtonActive,
                      { borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db' }
                    ]}
                    onPress={() => handleTimeChange(hour)}
                  >
                    <Text style={[
                      styles.timeButtonText,
                      reminderTime.hour === hour && styles.timeButtonTextActive,
                      { color: reminderTime.hour === hour ? '#ffffff' : 
                        (colorScheme === 'dark' ? '#ffffff' : '#000000') }
                    ]}>
                      {hour}:00
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Test Section */}
        <View style={[styles.section, { backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb' }]}>
          <ThemedText style={styles.sectionTitle}>🧪 Test</ThemedText>
          <TouchableOpacity
            style={styles.testButton}
            onPress={handleTestNotification}
            disabled={isLoading || !expoPushToken}
          >
            <Text style={styles.testButtonText}>
              {isLoading ? 'Gönderiliyor...' : 'Test Bildirimi Gönder'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={[styles.actionButton, styles.cancelButton]}
            onPress={() => {
              Alert.alert(
                'Tüm Bildirimleri İptal Et',
                'Zamanlanmış tüm bildirimler iptal edilecek. Emin misiniz?',
                [
                  { text: 'Vazgeç', style: 'cancel' },
                  { 
                    text: 'İptal Et', 
                    style: 'destructive',
                    onPress: cancelAllNotifications 
                  },
                ]
              );
            }}
          >
            <Text style={styles.cancelButtonText}>Tüm Bildirimleri İptal Et</Text>
          </TouchableOpacity>
        </View>

        {/* Info */}
        <View style={styles.infoSection}>
          <Text style={[
            styles.infoText,
            { color: colorScheme === 'dark' ? '#9ca3af' : '#6b7280' }
          ]}>
            💡 Bildirimler sadece fiziksel cihazlarda çalışır. Simulator'da test edemezsiniz.
          </Text>
          {expoPushToken && (
            <Text style={[
              styles.tokenText,
              { color: colorScheme === 'dark' ? '#9ca3af' : '#6b7280' }
            ]}>
              Token: {expoPushToken.substring(0, 20)}...
            </Text>
          )}
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  section: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    marginTop: 8,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  timeSelector: {
    marginTop: 20,
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  timeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
  },
  timeButtonActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  timeButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  timeButtonTextActive: {
    color: '#ffffff',
  },
  testButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  testButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionsSection: {
    marginBottom: 20,
  },
  actionButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#ef4444',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoSection: {
    backgroundColor: 'transparent',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  tokenText: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
});
