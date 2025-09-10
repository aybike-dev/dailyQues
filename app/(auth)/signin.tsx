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

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    setLoading(true);
    
    try {
      // Buraya gerçek authentication logic'i eklenecek
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Başarılı', 'Giriş yapıldı!', [
        { text: 'Tamam', onPress: () => router.replace('/(tabs)') }
      ]);
    } catch (error) {
      Alert.alert('Hata', 'Giriş yapılırken bir hata oluştu');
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
              Hoş Geldiniz
            </ThemedText>
            <ThemedText className="text-gray-600 text-center">
              Hesabınıza giriş yapın
            </ThemedText>
          </View>

          <View className="w-full space-y-4">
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
                placeholder="Şifrenizi girin"
                placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity>
              <Text className="text-blue-500 text-sm text-right">
                Şifremi unuttum
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSignIn}
              disabled={loading}
            >
              <Text className="text-white text-lg font-semibold">
                {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row items-center justify-center mt-6">
              <Text className={`${colorScheme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Hesabınız yok mu?{' '}
              </Text>
              <Link href="/(auth)/signup" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-500 font-semibold">
                    Kayıt Ol
                  </Text>
                </TouchableOpacity>
              </Link>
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
