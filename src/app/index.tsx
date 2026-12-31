import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppIcon } from '../../components/common/AppIcon';
import { AppText } from '../../components/common/AppText';

export default function IndexRoute() {
  const progress = useRef(new Animated.Value(0.12)).current;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(progress, { toValue: 1, duration: 850, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      Animated.timing(progress, { toValue: 0.12, duration: 850, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
    ]));
    animation.start();
    const timer = setTimeout(() => { animation.stop(); setReady(true); }, 1900);
    return () => { animation.stop(); clearTimeout(timer); };
  }, [progress]);

  if (ready) return <Redirect href="/(tabs)/home" />;

  return (
    <View style={s.container}>
      <StatusBar style="light" />
      <View style={s.mark}><AppIcon name="scan" tintColor="#43D98A" size={39} /></View>
      <AppText style={s.name}>SIKANA</AppText>
      <AppText style={s.tagline}>INTELLIGENT DOCUMENT WORKSPACE</AppText>
      <View style={s.loading}>
        <View style={s.track}><Animated.View style={[s.progress, { transform: [{ scaleX: progress }] }]} /></View>
        <AppText style={s.loadingText}>PREPARING YOUR WORKSPACE</AppText>
      </View>
      <AppText style={s.footer}>PAPER TO DIGITAL. MADE SIMPLE.</AppText>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09110C', alignItems: 'center', justifyContent: 'center', padding: 28 },
  mark: { width: 94, height: 94, borderRadius: 29, backgroundColor: '#142C1E', borderWidth: 1, borderColor: '#28583B', alignItems: 'center', justifyContent: 'center', marginBottom: 21 },
  name: { color: '#F5F8F6', fontSize: 31, fontWeight: '900', letterSpacing: 5 },
  tagline: { color: '#8CA997', fontSize: 9, fontWeight: '800', letterSpacing: 1.7, marginTop: 9 },
  loading: { width: '72%', alignItems: 'center', gap: 12, marginTop: 62 },
  track: { width: '100%', height: 4, borderRadius: 3, backgroundColor: '#203328', overflow: 'hidden' },
  progress: { width: '100%', height: 4, borderRadius: 3, backgroundColor: '#35D07F' },
  loadingText: { color: '#9AA99F', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 },
  footer: { position: 'absolute', bottom: 35, color: '#617568', fontSize: 8, fontWeight: '700', letterSpacing: 1 },
});
