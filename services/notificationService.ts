import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Notification davranışını ayarlıyoruz
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export interface PushNotificationService {
  expoPushToken: string | null;
  notification: Notifications.Notification | null;
}

class NotificationService {
  private expoPushToken: string | null = null;

  // Push notification izni isteme ve token alma
  async registerForPushNotificationsAsync(): Promise<string | null> {
    let token = null;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        alert('Push notification izni alınamadı!');
        return null;
      }
      
      try {
        const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
        if (!projectId) {
          throw new Error('Project ID bulunamadı');
        }
        
        token = (await Notifications.getExpoPushTokenAsync({
          projectId,
        })).data;
        
        console.log('Expo Push Token:', token);
        this.expoPushToken = token;
      } catch (e) {
        console.error('Push token alınırken hata:', e);
        return null;
      }
    } else {
      alert('Push notification sadece fiziksel cihazlarda çalışır!');
    }

    return token;
  }

  // Yerel notification gönderme
  async sendLocalNotification(
    title: string,
    body: string,
    data?: any,
    schedulingOptions?: Notifications.NotificationRequestInput['trigger']
  ) {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: data || {},
          sound: true,
        },
        trigger: schedulingOptions || null,
      });
    } catch (error) {
      console.error('Yerel notification gönderilirken hata:', error);
    }
  }

  // Günlük hatırlatma ayarlama
  async scheduleDailyReminder(hour: number = 9, minute: number = 0) {
    try {
      // Önce mevcut tüm zamanlanmış bildirimleri iptal et
      await Notifications.cancelAllScheduledNotificationsAsync();

      // Günlük hatırlatma ayarla
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🌟 DailyQues Hatırlatması',
          body: 'Bugünün sorularını yanıtlamayı unutma!',
          data: { type: 'daily_reminder' },
          sound: true,
        },
        trigger: {
          hour,
          minute,
          repeats: true,
        },
      });

      console.log(`Günlük hatırlatma ayarlandı: ${hour}:${minute}`);
    } catch (error) {
      console.error('Günlük hatırlatma ayarlanırken hata:', error);
    }
  }

  // Tüm zamanlanmış bildirimleri iptal etme
  async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      console.log('Tüm zamanlanmış bildirimler iptal edildi');
    } catch (error) {
      console.error('Bildirimler iptal edilirken hata:', error);
    }
  }

  // Push token'ı al
  getExpoPushToken(): string | null {
    return this.expoPushToken;
  }

  // Notification listener'ları ayarlama
  setupNotificationListeners(
    onNotificationReceived?: (notification: Notifications.Notification) => void,
    onNotificationResponse?: (response: Notifications.NotificationResponse) => void
  ) {
    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notification alındı:', notification);
        onNotificationReceived?.(notification);
      }
    );

    const responseListener = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('Notification response:', response);
        onNotificationResponse?.(response);
      }
    );

    return {
      notificationListener,
      responseListener,
    };
  }
}

export const notificationService = new NotificationService();
export default notificationService;
