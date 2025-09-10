import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        {/* Logo/App Icon Area */}
        <View className="items-center mb-12">
          <View className="w-24 h-24 bg-blue-500 rounded-full items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">DQ</Text>
          </View>
          <ThemedText type="title" className="text-4xl font-bold mb-2">
            DailyQues
          </ThemedText>
          <ThemedText className="text-lg text-center text-gray-600 max-w-sm">
            Günlük sorularınızı takip edin ve kişisel gelişiminizi destekleyin
          </ThemedText>
        </View>

        {/* Features */}
        <View className="w-full mb-12 space-y-4">
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-blue-100 rounded-full items-center justify-center mr-3">
              <Text className="text-blue-500 text-lg">📝</Text>
            </View>
            <Text className={`flex-1 ${colorScheme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
              Günlük sorular ve hedefler
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-green-100 rounded-full items-center justify-center mr-3">
              <Text className="text-green-500 text-lg">📊</Text>
            </View>
            <Text className={`flex-1 ${colorScheme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
              İlerleme takibi ve analitik
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-purple-100 rounded-full items-center justify-center mr-3">
              <Text className="text-purple-500 text-lg">🎯</Text>
            </View>
            <Text className={`flex-1 ${colorScheme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
              Kişiselleştirilmiş deneyim
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="w-full space-y-4">
          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity style={styles.primaryButton}>
              <Text className="text-white text-lg font-semibold">
                Başlayın - Ücretsiz
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(auth)/signin" asChild>
            <TouchableOpacity 
              style={[
                styles.secondaryButton,
                { 
                  borderColor: colorScheme === 'dark' ? '#4b5563' : '#d1d5db',
                  backgroundColor: colorScheme === 'dark' ? '#374151' : '#ffffff'
                }
              ]}
            >
              <Text className={`text-lg font-semibold ${
                colorScheme === 'dark' ? 'text-white' : 'text-gray-700'
              }`}>
                Giriş Yap
              </Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Footer */}
        <View className="mt-8">
          <Text className={`text-sm text-center ${
            colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Devam ederek{' '}
            <Text className="text-blue-500">Kullanım Şartları</Text> ve{' '}
            <Text className="text-blue-500">Gizlilik Politikası</Text>'nı kabul etmiş olursunuz.
          </Text>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    width: '100%',
  },
  secondaryButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    width: '100%',
  },
});
