import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();

  const handleSignUp = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Hata', 'Şifreler eşleşmiyor');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Hata', 'Şifre en az 6 karakter olmalıdır');
      return;
    }

    setLoading(true);
    
    try {
      // Buraya gerçek authentication logic'i eklenecek
      // Şimdilik basit bir simülasyon yapıyoruz
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Başarılı', 'Hesabınız oluşturuldu!', [
        { text: 'Tamam', onPress: () => router.replace('/(tabs)') }
      ]);
    } catch (error) {
      Alert.alert('Hata', 'Hesap oluşturulurken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <ThemedView style={styles.content}>
          <View className="items-center mb-8">
            <ThemedText type="title" className="text-3xl font-bold mb-2">
              Hesap Oluşturun
            </ThemedText>
            <ThemedText className="text-gray-600 text-center">
              DailyQues'e katılın ve günlük sorularınızı takip edin
            </ThemedText>
          </View>

          <View className="w-full space-y-4">
            <View>
              <Text className={`text-sm font-medium mb-2 ${
                colorScheme === 'dark' ? 'text-white' : 'text-gray-700'
              }`}>
                Ad Soyad
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb',
                    borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db',
                    color: colorScheme === 'dark' ? '#ffffff' : '#000000'
                  }
                ]}
                placeholder="Adınız ve soyadınız"
                placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>

            <View>
              <Text className={`text-sm font-medium mb-2 ${
                colorScheme === 'dark' ? 'text-white' : 'text-gray-700'
              }`}>
                E-posta
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb',
                    borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db',
                    color: colorScheme === 'dark' ? '#ffffff' : '#000000'
                  }
                ]}
                placeholder="ornek@email.com"
                placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View>
              <Text className={`text-sm font-medium mb-2 ${
                colorScheme === 'dark' ? 'text-white' : 'text-gray-700'
              }`}>
                Şifre
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb',
                    borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db',
                    color: colorScheme === 'dark' ? '#ffffff' : '#000000'
                  }
                ]}
                placeholder="En az 6 karakter"
                placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <View>
              <Text className={`text-sm font-medium mb-2 ${
                colorScheme === 'dark' ? 'text-white' : 'text-gray-700'
              }`}>
                Şifre Tekrar
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { 
                    backgroundColor: colorScheme === 'dark' ? '#374151' : '#f9fafb',
                    borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db',
                    color: colorScheme === 'dark' ? '#ffffff' : '#000000'
                  }
                ]}
                placeholder="Şifrenizi tekrar girin"
                placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text className="text-white text-lg font-semibold">
                {loading ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row items-center justify-center mt-6">
              <Text className={`${colorScheme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Zaten hesabınız var mı?{' '}
              </Text>
              <Link href="/(auth)/signin" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-500 font-semibold">
                    Giriş Yap
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>

            <View className="mt-8 pt-6 border-t border-gray-200">
              <Text className={`text-xs text-center ${
                colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Hesap oluşturarak{' '}
                <Text className="text-blue-500">Kullanım Şartları</Text> ve{' '}
                <Text className="text-blue-500">Gizlilik Politikası</Text>'nı kabul etmiş olursunuz.
              </Text>
            </View>
          </View>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    minHeight: '100%',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
