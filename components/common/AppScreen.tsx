import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppPreferences } from '../../src/context/AppPreferences';

export function AppScreen({ children }: { children: ReactNode }) {
  const { colors } = useAppPreferences();

  return (
    <SafeAreaView edges={['top']} className="flex-1" style={{ backgroundColor: colors.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 gap-6 px-6 pb-10 pt-6">
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
