import React, { useEffect } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    View,
} from 'react-native';
 
type Props = {
  onFinish: () => void;
};
 
const { width } = Dimensions.get('window');
 
const SplashScreen = ({ onFinish }: Props) => {
 
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);
    return () => clearTimeout(timer);
  }, []);
 
  return (
    <View style={styles.container}>
 
      {/* Círculos decorativos */}
      <View style={styles.circleLarge} />
      <View style={styles.circleSmall} />
      <View style={styles.circleTiny} />
 
      {/* Contenido central */}
      <View style={styles.center}>
 
        {/* LOGO */}
        <View style={styles.logoWrapper}>
          <View style={styles.logoGlow} />
          <View style={styles.logoOuter}>
            <View style={styles.logoInner}>
              <View style={styles.logoIcon}>
                <View style={styles.iconBar} />
                <View style={styles.iconDiag} />
                <View style={styles.iconBarRight} />
              </View>
            </View>
          </View>
        </View>
 
        {/* NOMBRE */}
        <Text style={styles.bankName}>
          Nova<Text style={styles.bankNameAccent}>Bank</Text>
        </Text>
 
        {/* LÍNEA */}
        <View style={styles.line} />
 
        {/* TAGLINE */}
        <Text style={styles.tagline}>Tu futuro financiero, hoy</Text>
 
      </View>
 
      {/* FOOTER */}
      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>
        <Text style={styles.footerText}>Cargando...</Text>
      </View>
 
    </View>
  );
};
 
export default SplashScreen;
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1628',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleLarge: {
    position: 'absolute',
    width: width * 1.1,
    height: width * 1.1,
    borderRadius: width * 0.55,
    backgroundColor: '#1A3A8F',
    opacity: 0.25,
    top: -width * 0.35,
    right: -width * 0.3,
  },
  circleSmall: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: '#2563EB',
    opacity: 0.1,
    bottom: -width * 0.15,
    left: -width * 0.2,
  },
  circleTiny: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3B82F6',
    opacity: 0.08,
    bottom: 120,
    right: 30,
  },
  center: {
    alignItems: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  logoGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2563EB',
    opacity: 0.15,
  },
  logoOuter: {
    width: 88,
    height: 88,
    borderRadius: 26,
    backgroundColor: '#1A3A8F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
  },
  logoInner: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    width: 32,
    height: 36,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  iconBar: {
    width: 5,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  iconDiag: {
    position: 'absolute',
    width: 5,
    height: 42,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    left: 13.5,
    bottom: -3,
    transform: [{ rotate: '22deg' }],
  },
  iconBarRight: {
    width: 5,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  bankName: {
    fontSize: 42,
    fontWeight: '300',
    color: '#FFFFFF',
    letterSpacing: 3,
    marginBottom: 14,
  },
  bankNameAccent: {
    fontWeight: '700',
    color: '#60A5FA',
  },
  line: {
    width: 80,
    height: 2,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
    marginBottom: 14,
    opacity: 0.8,
  },
  tagline: {
    fontSize: 14,
    color: '#93C5FD',
    letterSpacing: 1.5,
    fontWeight: '300',
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1E40AF',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#60A5FA',
    width: 18,
  },
  footerText: {
    color: '#475569',
    fontSize: 12,
    letterSpacing: 1,
  },
});