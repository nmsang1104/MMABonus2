import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileItem({ icon, title, color = '#2563EB', onPress }) {
  return (
      <View style={styles.row}>
        {icon}
        <Text style={styles.title}>{title}</Text>
        <View style={{ flex: 1 }} />
        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  title: { fontSize: 16, color: '#111827', fontWeight: '500' },
});
