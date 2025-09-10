# 📱 Push Notification Rehberi

Bu dosya DailyQues uygulamasının push notification özelliklerini açıklar.

## 🚀 Kurulum

Push notification özellikleri otomatik olarak kurulmuştur. Gerekli paketler:

- `expo-notifications`: Bildirim yönetimi
- `expo-device`: Cihaz bilgisi kontrolü
- `expo-constants`: Proje konfigürasyonu

## ✨ Özellikler

### 1. **Otomatik İzin Alma**

- Uygulama açıldığında otomatik olarak bildirim izni istenir
- iOS ve Android için uyumlu
- Token otomatik olarak alınır ve saklanır

### 2. **Günlük Hatırlatmalar**

- Kullanıcı belirlediği saatte günlük hatırlatma alabilir
- Varsayılan: 09:00
- Özelleştirilebilir saatler: 8:00, 9:00, 10:00, 12:00, 18:00, 20:00

### 3. **Test Bildirimleri**

- Geliştiriciler için test bildirimi gönderme
- Anında yerel bildirim
- Token durumu kontrolü

### 4. **Bildirim Ayarları**

- Kolay açma/kapama
- Saat seçenekleri
- Tüm bildirimleri iptal etme

## 📂 Dosya Yapısı

```
├── services/
│   └── notificationService.ts      # Ana notification servisi
├── hooks/
│   └── useNotifications.ts         # React hook
├── app/
│   ├── _layout.tsx                 # Auto-init
│   └── (tabs)/
│       ├── notifications.tsx       # Ayarlar sayfası
│       └── index.tsx               # Test butonları
└── app.json                        # Expo konfigürasyonu
```

## 🔧 Kullanım

### Hook Kullanımı

```tsx
import { useNotifications } from "@/hooks/useNotifications";

function MyComponent() {
  const {
    expoPushToken, // Push token
    sendLocalNotification, // Yerel bildirim gönder
    scheduleDailyReminder, // Günlük hatırlatma ayarla
    cancelAllNotifications, // Tüm bildirimleri iptal et
  } = useNotifications();

  // Örnek kullanım
  const handleSend = () => {
    sendLocalNotification("Test Başlık", "Test mesajı", { extraData: "value" });
  };
}
```

### Servis Kullanımı

```tsx
import notificationService from "@/services/notificationService";

// Doğrudan servis kullanımı
await notificationService.registerForPushNotificationsAsync();
await notificationService.sendLocalNotification("Başlık", "Mesaj");
```

## ⚠️ Önemli Notlar

1. **Fiziksel Cihaz Gerekli**: Push notifications sadece fiziksel cihazlarda çalışır, simulator'da test edilemez.

2. **İzin Gerekli**: Kullanıcı bildirim iznini reddetirse özellik çalışmaz.

3. **Token Yönetimi**: Push token her uygulama başlatıldığında yenilenir.

4. **Platform Farkları**:
   - iOS: Otomatik izin isteme
   - Android: Bildirim kanalı oluşturma

## 🔄 Güncellemeler

- ✅ Temel push notification
- ✅ Günlük hatırlatmalar
- ✅ Test bildirimleri
- ✅ Ayarlar sayfası
- 🔄 Remote push notifications (gelecek)
- 🔄 Bildirim kategorileri (gelecek)
- 🔄 Rich notifications (gelecek)

## 🐛 Sorun Giderme

### Token Alınamıyor

- Cihazın internete bağlı olduğundan emin olun
- Uygulamayı yeniden başlatın
- Expo Go yerine development build kullanın

### Bildirimler Gelmiyor

- Sistem ayarlarından bildirim izni kontrol edin
- Cihazın sessize alınmamış olduğundan emin olun
- Bildirim ayarları sayfasından test yapın

### Development Build

Production'da kullanım için:

```bash
npx expo run:ios
npx expo run:android
```

## 📱 Test Etme

1. Fiziksel cihaza uygulamayı yükleyin
2. Bildirim iznini verin
3. Ana sayfadaki test butonlarını kullanın
4. Bildirimler sekmesinden ayarları yapın
