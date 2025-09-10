import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Question {
  id: string;
  date: string;
  question: string;
  answer?: string;
  isAnswered: boolean;
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const [todayQuestion, setTodayQuestion] = useState<Question | null>(null);
  const [pastQuestions, setPastQuestions] = useState<Question[]>([]);
  const [answer, setAnswer] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Bugünün tarihini al
  const today = new Date().toISOString().split('T')[0];

  // Mock veriler - gerçek uygulamada API'den gelecek
  const mockQuestions: Question[] = [
    {
      id: '1',
      date: today,
      question: 'Bugün kendini nasıl hissediyorsun ve bunun nedeni nedir?',
      isAnswered: false,
    },
    {
      id: '2',
      date: '2025-09-08',
      question: 'Bu hafta başardığın en önemli şey neydi?',
      answer: 'Yeni bir projeyi tamamladım ve kendimi çok iyi hissediyorum.',
      isAnswered: true,
    },
    {
      id: '3',
      date: '2025-09-07',
      question: 'Gelecek ay için kendine verdiğin bir söz var mı?',
      answer: 'Daha düzenli spor yapacağım ve kitap okuma alışkanlığı kazanacağım.',
      isAnswered: true,
    },
    {
      id: '4',
      date: '2025-09-06',
      question: 'En son ne zaman yeni bir şey öğrendin?',
      isAnswered: false,
    },
    {
      id: '5',
      date: '2025-09-05',
      question: 'Bugün birini mutlu etmek için ne yaptın?',
      answer: 'Arkadaşıma sürpriz kahve götürdüm.',
      isAnswered: true,
    },
  ];

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = () => {
    // Bugünün sorusunu bul
    const todayQ = mockQuestions.find(q => q.date === today);
    setTodayQuestion(todayQ || null);

    // Geçmiş soruları sırala (en yeni üstte)
    const pastQ = mockQuestions
      .filter(q => q.date !== today)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setPastQuestions(pastQ);
  };

  const onRefresh = () => {
    setRefreshing(true);
    // API çağrısı simülasyonu
    setTimeout(() => {
      loadQuestions();
      setRefreshing(false);
    }, 1000);
  };

  const handleAnswerSubmit = () => {
    if (!answer.trim()) {
      Alert.alert('Uyarı', 'Lütfen cevabınızı yazın.');
      return;
    }

    if (todayQuestion) {
      const updatedQuestion = {
        ...todayQuestion,
        answer: answer.trim(),
        isAnswered: true,
      };
      setTodayQuestion(updatedQuestion);
      setAnswer('');
      Alert.alert('Teşekkürler!', 'Cevabınız kaydedildi. 🎉');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <ThemedView className="flex-1">
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View className="p-5 items-center mb-2">
          <ThemedText type="title" className="text-3xl font-bold mb-1">
            DailyQues
          </ThemedText>
          <Text className={`text-base font-medium ${
            colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {formatDate(today)}
          </Text>
        </View>

        {/* Today's Question */}
        {todayQuestion && (
          <View className={`mx-5 mb-5 p-5 rounded-2xl border ${
            colorScheme === 'dark' 
              ? 'bg-gray-800 border-gray-600' 
              : 'bg-white border-gray-200'
          } shadow-lg`}>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-base font-semibold text-blue-500">
                🌟 Bugünün Sorusu
              </Text>
              {todayQuestion.isAnswered && (
                <View className="bg-green-100 px-3 py-1 rounded-full">
                  <Text className="text-xs font-medium text-green-800">
                    ✓ Yanıtlandı
                  </Text>
                </View>
              )}
            </View>
            
            <Text className={`text-lg font-medium mb-5 leading-7 ${
              colorScheme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {todayQuestion.question}
            </Text>

            {!todayQuestion.isAnswered ? (
              <View className="mt-4">
                <TextInput
                  className={`border rounded-xl p-4 text-base min-h-[100px] mb-4 ${
                    colorScheme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-gray-50 border-gray-300 text-black'
                  }`}
                  placeholder="Cevabınızı buraya yazın..."
                  placeholderTextColor={colorScheme === 'dark' ? '#9ca3af' : '#6b7280'}
                  value={answer}
                  onChangeText={setAnswer}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  className="bg-blue-500 rounded-xl py-4 items-center"
                  onPress={handleAnswerSubmit}
                >
                  <Text className="text-white text-base font-semibold">
                    Cevabı Kaydet
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="mt-4 p-4 bg-gray-50 rounded-xl">
                <Text className={`text-sm font-medium mb-2 ${
                  colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Cevabınız:
                </Text>
                <Text className={`text-base leading-6 ${
                  colorScheme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {todayQuestion.answer}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Past Questions */}
        <View className="px-5">
          <ThemedText type="subtitle" className="text-xl font-semibold mb-4">
            📚 Geçmiş Sorular
          </ThemedText>
          
          {pastQuestions.length === 0 ? (
            <View className={`p-10 rounded-xl items-center ${
              colorScheme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <Text className={`text-base text-center ${
                colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Henüz geçmiş soru bulunmuyor.
              </Text>
            </View>
          ) : (
            pastQuestions.map((question) => (
              <View
                key={question.id}
                className={`mb-4 p-4 rounded-xl border ${
                  colorScheme === 'dark'
                    ? 'bg-gray-800 border-gray-600'
                    : 'bg-white border-gray-200'
                } shadow-sm`}
              >
                <View className="flex-row justify-between items-center mb-3">
                  <Text className={`text-sm font-medium ${
                    colorScheme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {formatDate(question.date)}
                  </Text>
                  <View className={`px-2 py-1 rounded-2xl ${
                    question.isAnswered ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    <Text className={`text-xs font-medium ${
                      question.isAnswered ? 'text-green-800' : 'text-yellow-800'
                    }`}>
                      {question.isAnswered ? 'Yanıtlandı' : 'Yanıtsız'}
                    </Text>
                  </View>
                </View>
                
                <Text className={`text-base mb-3 leading-6 ${
                  colorScheme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {question.question}
                </Text>

                {question.isAnswered && question.answer && (
                  <View className="mt-3 pt-3 border-t border-gray-200">
                    <Text className={`text-sm leading-5 italic ${
                      colorScheme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {question.answer}
                    </Text>
                  </View>
                )}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}
