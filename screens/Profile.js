import { View, Text, StyleSheet, Image } from 'react-native';
import ProfileItem from '../components/ProfileItem';
import { Ionicons, Feather } from '@expo/vector-icons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('../assets/bg-profile.png')} />
        <View style={styles.avatar}>
          <Text style={styles.avatarLetter}>K</Text>
          <View style={styles.camera}>
            <Ionicons name="camera" size={14} color="white" />
          </View>
        </View>
        <Text style={styles.name}>Phạm Quang Khang (KHANGPQ3)</Text>
        <Text style={styles.subName}>(BM SE)</Text>
      </View>

      <View style={styles.list}>
        <ProfileItem
          icon={<Ionicons name="person-sharp" size={24} style={styles.icon} />}
          title="My Profile"
        />
        <View style={styles.divider} />
        <ProfileItem
          icon={<Ionicons name="settings" size={24} style={styles.icon} />}
          title="Settings"
        />
        <View style={styles.divider} />
        <ProfileItem
          icon={<Feather name="life-buoy" size={24} style={styles.icon} />}
          title="Support"
        />
        <View style={styles.divider} />
        <ProfileItem
          icon={<FontAwesome name="question-circle" style={styles.icon} size={24} />}
          title="FAQ"
        />
        <View style={styles.divider} />
        <ProfileItem
          icon={<Ionicons name="person-sharp" size={24} style={styles.icon} />}
          title="Admin"
        />
        <View style={styles.divider} />
        <ProfileItem
          icon={<Ionicons name="log-out-sharp" size={24} style={styles.icon} />}
          title="Logout"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>myFPT Version 5.9.10</Text>
        <Text style={styles.footerText}>Copyright © FPT Software 2021</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', marginTop: 30 },
  card: {
    margin: 16,
    paddingVertical: 16,
    backgroundColor: 'fff',
    borderRadius: 8,
    alignItems: 'center',
  },
  avatar: {
    position: 'relative',
    top: '-42px',
    width: 84,
    height: 84,
    borderRadius: 50,
    backgroundColor: '#daf2fc',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid #F3F4F6',
  },
  avatarLetter: { fontSize: 40, color: '#1E88E5', fontWeight: '700' },
  camera: {
    position: 'absolute',
    right: 5,
    bottom: -5,
    backgroundColor: 'gray',
    borderRadius: 16,
    padding: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
  },
  icon: {
    color: '#1E88E5',
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginTop: -30,
  },
  subName: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'center',
  },
  list: { marginHorizontal: 16, borderRadius: 8 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '#E5E7EB' },
  footer: { alignItems: 'center', marginTop: 16 },
  footerText: { color: '#9AA0A6', fontSize: 12 },
});
