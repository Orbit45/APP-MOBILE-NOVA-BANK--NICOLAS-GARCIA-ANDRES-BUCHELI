import React, { useState } from 'react';
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
  onLogout: () => void;
};

const CHART_POINTS = [10, 35, 20, 50, 30, 60, 45, 75, 55, 90];

const QUICK_ACTIONS = [
  { id: '1', label: 'Depositar',  icon: '↓' },
  { id: '2', label: 'Transferir', icon: '⇄' },
  { id: '3', label: 'Pagar',      icon: '📋' },
  { id: '4', label: 'Más',        icon: '···' },
];

const ACCESOS = [
  { id: '1', label: 'Recargar\ncelular', icon: '📱' },
  { id: '2', label: 'Pagar\nservicios',  icon: '💡' },
  { id: '3', label: 'Tarjetas',          icon: '💳' },
  { id: '4', label: 'Inversiones',       icon: '📊' },
  { id: '5', label: 'Ver más',           icon: '🎁' },
];

const CUENTAS = [
  { id: '1', nombre: 'Cuenta de Ahorros', numero: '•••• 5678', saldo: '$8,430.20',  bgColor: '#F3EEFF', icon: '🐷' },
  { id: '2', nombre: 'Cuenta Corriente',  numero: '•••• 9012', saldo: '$15,250.35', bgColor: '#E1F5EE', icon: '💳' },
];

const MOVIMIENTOS = [
  { id: '1', titulo: 'Supermercado La 14',         sub: 'Compras',        monto: '- $125.80',   fecha: 'Hoy',    bgColor: '#FEF0F0', icon: '🛒', positivo: false },
  { id: '2', titulo: 'Transferencia a Juan Pérez',  sub: 'Transferencias', monto: '- $500.00',   fecha: 'Ayer',   bgColor: '#EBF4FF', icon: '↔️', positivo: false },
  { id: '3', titulo: 'Salario',                    sub: 'Ingreso',        monto: '+ $2,800.00', fecha: '12 May', bgColor: '#E1F5EE', icon: '⬇',  positivo: true  },
];

const TABS = [
  { id: 'inicio',   label: 'Inicio',   icon: '🏠', special: false },
  { id: 'cuentas',  label: 'Cuentas',  icon: '🪪', special: false },
  { id: 'pagar',    label: 'Pagar',    icon: '$',  special: true  },
  { id: 'tarjetas', label: 'Tarjetas', icon: '💳', special: false },
  { id: 'mas',      label: 'Más',      icon: '⊞',  special: false },
];

const MiniChart = () => {
  const max = Math.max(...CHART_POINTS);
  const min = Math.min(...CHART_POINTS);
  const chartH = 40;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: chartH, gap: 3 }}>
      {CHART_POINTS.map((v, i) => {
        const heightPct = (v - min) / (max - min);
        const barH = Math.max(4, heightPct * chartH);
        const isLast = i === CHART_POINTS.length - 1;
        return (
          <View
            key={i}
            style={{
              flex: 1,
              height: barH,
              backgroundColor: isLast ? '#E040FB' : 'rgba(224,64,251,0.25)',
              borderRadius: 3,
            }}
          />
        );
      })}
    </View>
  );
};

const HomeScreen = ({ onLogout }: Props) => {
  const [activeTab,    setActiveTab]    = useState('inicio');
  const [saldoVisible, setSaldoVisible] = useState(true);

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm('¿Estás seguro que deseas salir?');
      if (confirmed) onLogout();
    } else {
      const { Alert } = require('react-native');
      Alert.alert(
        'Cerrar sesión',
        '¿Estás seguro que deseas salir?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Salir', style: 'destructive', onPress: () => onLogout() },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0E0A1F" />

      {/* HEADER */}
      <View style={styles.header}>

        {/* TOP BAR */}
        <View style={styles.topBar}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>MJ</Text>
            </View>
            <View>
              <Text style={styles.greeting}>Hola, Nicolas</Text>
              <Text style={styles.greetingSub}>Qué bueno verte de nuevo 👋</Text>
            </View>
          </View>
          <View style={styles.topIcons}>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>🔔</Text>
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>✉️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={handleLogout}>
              <Text style={styles.iconBtnText}>🚪</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SALDO */}
        <View style={styles.balanceSection}>
          <Text style={styles.balanceLabel}>SALDO DISPONIBLE</Text>
          <Text style={styles.balanceAmount}>
            <Text style={styles.balanceCurrency}>$ </Text>
            {saldoVisible ? '25,680' : '••••••'}
            <Text style={styles.balanceDecimals}>{saldoVisible ? '.50' : ''}</Text>
          </Text>
          <View style={styles.balanceSubRow}>
            <Text style={styles.balanceSub}>
              Saldo actual {saldoVisible ? '$26,150.75' : '$  ••••••'}
            </Text>
            <View style={styles.badgeGrowth}>
              <Text style={styles.badgeGrowthText}>↑ 8.5%</Text>
            </View>
            <TouchableOpacity onPress={() => setSaldoVisible(v => !v)} style={styles.eyeBtn}>
              <Text style={styles.eyeIcon}>{saldoVisible ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ACCIONES RÁPIDAS */}
        <View style={styles.actionsRow}>
          {QUICK_ACTIONS.map(a => (
            <TouchableOpacity key={a.id} style={styles.actionItem} activeOpacity={0.7}>
              <View style={styles.actionIcon}>
                <Text style={styles.actionIconText}>{a.icon}</Text>
              </View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </View>

      {/* SCROLL */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* ACCESOS RÁPIDOS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Accesos rápidos</Text>
            <TouchableOpacity><Text style={styles.sectionLink}>Personalizar ✏</Text></TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.accesosRow}>
              {ACCESOS.map(a => (
                <TouchableOpacity key={a.id} style={styles.accesoItem} activeOpacity={0.7}>
                  <View style={styles.accesoIcon}>
                    <Text style={styles.accesoIconText}>{a.icon}</Text>
                  </View>
                  <Text style={styles.accesoLabel}>{a.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* MIS CUENTAS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mis cuentas</Text>
            <TouchableOpacity><Text style={styles.sectionLink}>Ver todas ›</Text></TouchableOpacity>
          </View>
          <View style={styles.card}>
            {CUENTAS.map((c, idx) => (
              <React.Fragment key={c.id}>
                <TouchableOpacity style={styles.cuentaRow} activeOpacity={0.7}>
                  <View style={[styles.cuentaAvatar, { backgroundColor: c.bgColor }]}>
                    <Text style={styles.cuentaAvatarText}>{c.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cuentaNombre}>{c.nombre}</Text>
                    <Text style={styles.cuentaNumero}>{c.numero}</Text>
                  </View>
                  <Text style={styles.cuentaSaldo}>{c.saldo}</Text>
                  <Text style={styles.cuentaChevron}>›</Text>
                </TouchableOpacity>
                {idx < CUENTAS.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* MOVIMIENTOS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Movimientos recientes</Text>
            <TouchableOpacity><Text style={styles.sectionLink}>Ver todos ›</Text></TouchableOpacity>
          </View>
          <View style={styles.card}>
            {MOVIMIENTOS.map((m, idx) => (
              <React.Fragment key={m.id}>
                <TouchableOpacity style={styles.movRow} activeOpacity={0.7}>
                  <View style={[styles.movAvatar, { backgroundColor: m.bgColor }]}>
                    <Text style={styles.movAvatarText}>{m.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.movTitulo}>{m.titulo}</Text>
                    <Text style={styles.movSub}>{m.sub}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.movMonto, { color: m.positivo ? '#059669' : '#1A1033' }]}>
                      {m.monto}
                    </Text>
                    <Text style={styles.movFecha}>{m.fecha}</Text>
                  </View>
                </TouchableOpacity>
                {idx < MOVIMIENTOS.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* BANNER */}
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Text style={styles.bannerEmoji}>🪴</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Haz crecer tu dinero</Text>
            <Text style={styles.bannerSub}>
              Conoce nuestras opciones de inversión y aumenta tu patrimonio.
            </Text>
          </View>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Conocer</Text>
          </TouchableOpacity>
        </View>

        {/* CERRAR SESIÓN */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* TAB BAR */}
      <View style={styles.tabBar}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tabItem, tab.special && styles.tabSpecial]}
            onPress={() => setActiveTab(tab.id)}
            activeOpacity={0.8}
          >
            {tab.special ? (
              <>
                <View style={styles.tabSpecialCircle}>
                  <Text style={styles.tabSpecialIcon}>{tab.icon}</Text>
                </View>
                <Text style={styles.tabSpecialLabel}>{tab.label}</Text>
              </>
            ) : (
              <>
                <Text style={[styles.tabIcon, activeTab === tab.id && styles.tabIconActive]}>
                  {tab.icon}
                </Text>
                <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
              </>
            )}
          </TouchableOpacity>
        ))}
      </View>

    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: '#F6F4FB' },
  header:           { backgroundColor: '#0E0A1F', paddingBottom: 28 },
  topBar:           { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 20 },
  avatarRow:        { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar:           { width: 40, height: 40, borderRadius: 20, backgroundColor: '#7B2FBE', justifyContent: 'center', alignItems: 'center' },
  avatarText:       { color: '#fff', fontWeight: '700', fontSize: 13 },
  greeting:         { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  greetingSub:      { color: '#9B89C4', fontSize: 12, marginTop: 1 },
  topIcons:         { flexDirection: 'row', gap: 8 },
  iconBtn:          { position: 'relative', width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.07)', justifyContent: 'center', alignItems: 'center' },
  iconBtnText:      { fontSize: 16 },
  notifDot:         { position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: 4, backgroundColor: '#E040FB', borderWidth: 1.5, borderColor: '#0E0A1F' },
  balanceSection:   { paddingHorizontal: 24, marginBottom: 28 },
  balanceLabel:     { fontSize: 11, color: '#7B6BAB', letterSpacing: 0.8, marginBottom: 8 },
  balanceAmount:    { fontSize: 38, fontWeight: '300', color: '#FFFFFF', letterSpacing: -1.5, lineHeight: 44 },
  balanceCurrency:  { fontSize: 20, fontWeight: '400', color: '#9B89C4' },
  balanceDecimals:  { fontSize: 22, color: '#E040FB' },
  balanceSubRow:    { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  balanceSub:       { fontSize: 12, color: '#7B6BAB' },
  badgeGrowth:      { backgroundColor: 'rgba(100,220,150,0.12)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  badgeGrowthText:  { color: '#64DC96', fontSize: 11, fontWeight: '600' },
  eyeBtn:           { marginLeft: 'auto' },
  eyeIcon:          { fontSize: 16 },
  actionsRow:       { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24 },
  actionItem:       { alignItems: 'center', gap: 8 },
  actionIcon:       { width: 52, height: 52, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.06)', justifyContent: 'center', alignItems: 'center' },
  actionIconText:   { fontSize: 20, color: '#E040FB' },
  actionLabel:      { fontSize: 11, color: '#9B89C4', fontWeight: '500' },
  scroll:           { flex: 1, backgroundColor: '#F6F4FB' },
  scrollContent:    { paddingTop: 24, paddingHorizontal: 20 },
  section:          { marginBottom: 24 },
  sectionHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle:     { fontSize: 14, fontWeight: '600', color: '#1A1033' },
  sectionLink:      { fontSize: 12, color: '#7B2FBE', fontWeight: '600' },
  accesosRow:       { flexDirection: 'row', gap: 10, paddingRight: 4 },
  accesoItem:       { alignItems: 'center', width: 62, gap: 8 },
  accesoIcon:       { width: 52, height: 52, borderRadius: 16, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 0.5, borderColor: 'rgba(123,47,190,0.1)' },
  accesoIconText:   { fontSize: 22 },
  accesoLabel:      { fontSize: 10, color: '#5C5080', fontWeight: '500', textAlign: 'center', lineHeight: 14 },
  card:             { backgroundColor: '#FFFFFF', borderRadius: 20, borderWidth: 0.5, borderColor: 'rgba(123,47,190,0.08)', overflow: 'hidden' },
  divider:          { height: 0.5, backgroundColor: '#F0ECF8', marginHorizontal: 16 },
  cuentaRow:        { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  cuentaAvatar:     { width: 42, height: 42, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  cuentaAvatarText: { fontSize: 20 },
  cuentaNombre:     { fontSize: 13, fontWeight: '600', color: '#1A1033' },
  cuentaNumero:     { fontSize: 11, color: '#9B89C4', marginTop: 2 },
  cuentaSaldo:      { fontSize: 14, fontWeight: '700', color: '#1A1033' },
  cuentaChevron:    { fontSize: 18, color: '#C5B8E8', marginLeft: 4 },
  movRow:           { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  movAvatar:        { width: 42, height: 42, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  movAvatarText:    { fontSize: 20 },
  movTitulo:        { fontSize: 13, fontWeight: '600', color: '#1A1033' },
  movSub:           { fontSize: 11, color: '#9B89C4', marginTop: 2 },
  movMonto:         { fontSize: 13, fontWeight: '700' },
  movFecha:         { fontSize: 10, color: '#9B89C4', marginTop: 2 },
  banner:           { borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#7B2FBE', marginBottom: 16 },
  bannerIcon:       { width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  bannerEmoji:      { fontSize: 22 },
  bannerTitle:      { fontSize: 13, fontWeight: '700', color: '#FFFFFF', marginBottom: 3 },
  bannerSub:        { fontSize: 11, color: 'rgba(255,255,255,0.7)', lineHeight: 15 },
  bannerBtn:        { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12 },
  bannerBtnText:    { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  logoutBtn:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16, borderRadius: 16, borderWidth: 0.5, borderColor: 'rgba(224,64,251,0.25)', backgroundColor: 'rgba(224,64,251,0.05)', marginBottom: 8 },
  logoutIcon:       { fontSize: 18 },
  logoutText:       { fontSize: 14, fontWeight: '600', color: '#E040FB' },
  tabBar:           { flexDirection: 'row', backgroundColor: '#0E0A1F', paddingBottom: 16, paddingTop: 10 },
  tabItem:          { flex: 1, alignItems: 'center', gap: 4, paddingTop: 2 },
  tabSpecial:       { marginTop: -22 },
  tabSpecialCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#7B2FBE', justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
  tabSpecialIcon:   { fontSize: 22, color: '#FFFFFF', fontWeight: '800' },
  tabSpecialLabel:  { fontSize: 10, color: '#7B6BAB', fontWeight: '600' },
  tabIcon:          { fontSize: 20, color: '#4A3A6A' },
  tabIconActive:    { color: '#E040FB' },
  tabLabel:         { fontSize: 10, color: '#4A3A6A', fontWeight: '500' },
  tabLabelActive:   { color: '#E040FB', fontWeight: '700' },
});