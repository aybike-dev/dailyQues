import notificationService from '@/services/notificationService';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef, useState } from 'react';

export interface UseNotificationResult {
  expoPushToken: string | null;
  notification: Notifications.Notification | null;
  isLoading: boolean;
  error: string | null;
  registerForPushNotifications: () => Promise<string | null>;
  sendLocalNotification: (title: string, body: string, data?: any) => Promise<void>;
  scheduleDailyReminder: (hour?: number, minute?: number) => Promise<void>;
  cancelAllNotifications: () => Promise<void>;
}

export function useNotifications(): UseNotificationResult {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notifications.Notification | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    // Otomatik olarak push notification kaydını başlat
    registerForPushNotifications();

    // Notification listener'ları ayarla
    const listeners = notificationService.setupNotificationListeners(
      (notification) => {
        setNotification(notification);
      },
      (response) => {
        console.log('Notification tıklandı:', response);
        // Buraya notification tıklandığında yapılacak işlemler eklenebilir
      }
    );

    notificationListener.current = listeners.notificationListener;
    responseListener.current = listeners.responseListener;

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(notificationListener.current);
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  const registerForPushNotifications = async (): Promise<string | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const token = await notificationService.registerForPushNotificationsAsync();
      setExpoPushToken(token);
      return token;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Bilinmeyen hata';
      setError(errorMessage);
      console.error('Push notification kaydı başarısız:', errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const sendLocalNotification = async (title: string, body: string, data?: any): Promise<void> => {
    try {
      await notificationService.sendLocalNotification(title, body, data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Notification gönderilemedi';
      setError(errorMessage);
      console.error('Local notification hatası:', errorMessage);
    }
  };

  const scheduleDailyReminder = async (hour: number = 9, minute: number = 0): Promise<void> => {
    try {
      await notificationService.scheduleDailyReminder(hour, minute);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Günlük hatırlatma ayarlanamadı';
      setError(errorMessage);
      console.error('Günlük hatırlatma hatası:', errorMessage);
    }
  };

  const cancelAllNotifications = async (): Promise<void> => {
    try {
      await notificationService.cancelAllNotifications();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Bildirimler iptal edilemedi';
      setError(errorMessage);
      console.error('Bildirim iptal hatası:', errorMessage);
    }
  };

  return {
    expoPushToken,
    notification,
    isLoading,
    error,
    registerForPushNotifications,
    sendLocalNotification,
    scheduleDailyReminder,
    cancelAllNotifications,
  };
}
