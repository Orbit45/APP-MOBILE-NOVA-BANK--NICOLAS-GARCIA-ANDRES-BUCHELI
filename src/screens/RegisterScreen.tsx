import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
 
interface RegisterScreenProps {
  onGoBack: () => void;
}
 
const COUNTRIES = [
  { name: 'Colombia', code: '+57', flag: '🇨🇴' },
  { name: 'México', code: '+52', flag: '🇲🇽' },
  { name: 'Argentina', code: '+54', flag: '🇦🇷' },
  { name: 'Chile', code: '+56', flag: '🇨🇱' },
  { name: 'Perú', code: '+51', flag: '🇵🇪' },
  { name: 'Ecuador', code: '+593', flag: '🇪🇨' },
  { name: 'Venezuela', code: '+58', flag: '🇻🇪' },
];
 
const RegisterScreen = ({ onGoBack }: RegisterScreenProps) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [modalVisible, setModalVisible] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [registered, setRegistered] = useState(false);
 
  const isValidEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
 
  const errors = {
    firstName: !firstName.trim() ? 'El nombre es obligatorio' : '',
    lastName: !lastName.trim() ? 'El apellido es obligatorio' : '',
    email: !email.trim()
      ? 'El correo es obligatorio'
      : !isValidEmail(email)
      ? 'Ingresa un correo válido'
      : '',
  };
 
  const hasErrors = Object.values(errors).some(Boolean);
 
  const handleBlur = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));
 
  const handleRegister = () => {
    setTouched({ firstName: true, lastName: true, email: true });
    if (hasErrors) return;
    setRegistered(true);
  };
 
  // ── SUCCESS SCREEN ──────────────────────────────────────────────
  if (registered) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.successWrapper}>
          <View style={styles.successCard}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.successTitle}>¡Cuenta creada!</Text>
            <Text style={styles.successMessage}>
              Bienvenido, <Text style={styles.successName}>{firstName} {lastName}</Text>.{'\n'}
              Tu cuenta ha sido creada exitosamente.
            </Text>
            <View style={styles.successDivider} />
            <Text style={styles.successSub}>Ya puedes iniciar sesión con tu correo y contraseña.</Text>
            <TouchableOpacity style={styles.successButton} onPress={onGoBack}>
              <Text style={styles.successButtonText}>Ir al Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }
 
  // ── FORM SCREEN ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
 
      <View style={styles.header}>
        <Text style={styles.bankName}>NovaBank</Text>
        <Text style={styles.subtitle}>Create your account</Text>
      </View>
 
      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
 
          <Text style={styles.title}>Register</Text>
 
          {/* FIRST NAME */}
          <Text style={styles.label}>First Name <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, touched.firstName && errors.firstName ? styles.inputError : null]}
            placeholder="Enter your first name"
            placeholderTextColor="#94A3B8"
            autoCapitalize="words"
            value={firstName}
            onChangeText={setFirstName}
            onBlur={() => handleBlur('firstName')}
          />
          {touched.firstName && errors.firstName ? (
            <Text style={styles.errorText}>{errors.firstName}</Text>
          ) : null}
 
          {/* LAST NAME */}
          <Text style={styles.label}>Last Name <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, touched.lastName && errors.lastName ? styles.inputError : null]}
            placeholder="Enter your last name"
            placeholderTextColor="#94A3B8"
            autoCapitalize="words"
            value={lastName}
            onChangeText={setLastName}
            onBlur={() => handleBlur('lastName')}
          />
          {touched.lastName && errors.lastName ? (
            <Text style={styles.errorText}>{errors.lastName}</Text>
          ) : null}
 
          {/* COUNTRY SELECTOR */}
          <Text style={styles.label}>Country</Text>
          <TouchableOpacity
            style={styles.countrySelector}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.countryFlag}>{selectedCountry.flag}</Text>
            <Text style={styles.countryName}>{selectedCountry.name}</Text>
            <Text style={styles.countryCode}>{selectedCountry.code}</Text>
            <Text style={styles.chevron}>▾</Text>
          </TouchableOpacity>
 
          {/* PHONE */}
          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.phoneCodeBox}>
              <Text style={styles.phoneCodeText}>{selectedCountry.code}</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter your phone number"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>
 
          {/* EMAIL */}
          <Text style={styles.label}>Email <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, touched.email && errors.email ? styles.inputError : null]}
            placeholder="Enter your email"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            onBlur={() => handleBlur('email')}
          />
          {touched.email && errors.email ? (
            <Text style={styles.errorText}>{errors.email}</Text>
          ) : null}
 
          {/* ID NUMBER */}
          <Text style={styles.label}>ID Number (Cédula)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your ID number"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={idNumber}
            onChangeText={setIdNumber}
          />
 
          {/* PASSWORD */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Image
                source={
                  showPassword
                    ? require('../icons/Privacidad.png')
                    : require('../icons/visibilidad.png')
                }
                style={styles.eyeIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
 
          {/* REGISTER BUTTON */}
          <TouchableOpacity style={styles.registerButton} onPress={handleRegister} activeOpacity={0.85}>
            <Text style={styles.registerButtonText}>Create Account</Text>
          </TouchableOpacity>
 
          <Text style={styles.requiredNote}>
            <Text style={styles.required}>*</Text> Required fields
          </Text>
 
          <TouchableOpacity onPress={onGoBack}>
            <Text style={styles.loginText}>Already have an account? Login</Text>
          </TouchableOpacity>
 
          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
 
      {/* COUNTRY MODAL */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Select Country</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.countryItem,
                    selectedCountry.code === item.code && styles.countryItemSelected,
                  ]}
                  onPress={() => {
                    setSelectedCountry(item);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.countryItemFlag}>{item.flag}</Text>
                  <Text style={styles.countryItemName}>{item.name}</Text>
                  <Text style={styles.countryItemCode}>{item.code}</Text>
                  {selectedCountry.code === item.code && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
 
    </SafeAreaView>
  );
};
 
export default RegisterScreen;
 
const styles = StyleSheet.create({
 
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
 
  header: {
    paddingHorizontal: 30,
    marginTop: 30,
    marginBottom: 30,
  },
 
  bankName: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
 
  subtitle: {
    color: '#CBD5E1',
    marginTop: 6,
    fontSize: 14,
  },
 
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 30,
  },
 
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 28,
  },
 
  label: {
    color: '#334155',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600',
  },
 
  required: {
    color: '#EF4444',
    fontWeight: '700',
  },
 
  requiredNote: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 12,
    marginBottom: 4,
    textAlign: 'center',
  },
 
  input: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 15,
    marginBottom: 6,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
 
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
 
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginBottom: 14,
    marginLeft: 4,
    fontWeight: '500',
  },
 
  countrySelector: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
  },
 
  countryFlag: { fontSize: 22, marginRight: 10 },
  countryName: { flex: 1, fontSize: 15, color: '#0F172A', fontWeight: '500' },
  countryCode: { fontSize: 14, color: '#64748B', marginRight: 8, fontWeight: '600' },
  chevron: { fontSize: 16, color: '#94A3B8' },
 
  phoneRow: {
    flexDirection: 'row',
    marginBottom: 18,
    gap: 10,
  },
 
  phoneCodeBox: {
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
  },
 
  phoneCodeText: { fontSize: 15, color: '#0F172A', fontWeight: '700' },
 
  phoneInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
 
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 18,
  },
 
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#0F172A',
  },
 
  eyeButton: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
 
  // Cambiado de fontSize a width/height para Image
  eyeIcon: {
    width: 24,
    height: 24,
    tintColor: '#64748B',
  },
 
  registerButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
 
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
 
  loginText: {
    textAlign: 'center',
    marginTop: 16,
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
  },
 
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
 
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    maxHeight: '60%',
  },
 
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
 
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
 
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
 
  countryItemSelected: { backgroundColor: '#F1F5F9' },
  countryItemFlag: { fontSize: 24, marginRight: 14 },
  countryItemName: { flex: 1, fontSize: 15, color: '#0F172A', fontWeight: '500' },
  countryItemCode: { fontSize: 14, color: '#64748B', fontWeight: '600', marginRight: 10 },
  checkmark: { fontSize: 16, color: '#2563EB', fontWeight: '700' },
 
  // ── SUCCESS SCREEN ──────────────────────────────────────────────
  successWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
 
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 36,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
 
  successIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
 
  successTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 14,
    textAlign: 'center',
  },
 
  successMessage: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
 
  successName: {
    fontWeight: '700',
    color: '#0F172A',
  },
 
  successDivider: {
    width: '100%',
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 20,
  },
 
  successSub: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 28,
    lineHeight: 20,
  },
 
  successButton: {
    backgroundColor: '#0F172A',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
 
  successButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});