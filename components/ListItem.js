import { View, Text, StyleSheet, Image } from 'react-native';

export default function ListItem({ icon, title, subtitle, viewMode }) {
  return (
    <View
      style={viewMode === 'list' ? styles.row : styles.column}
    >
      <View style={styles.iconBox}>
        <Image source={icon} style={styles.icon} />
      </View>
      {viewMode === 'menu' && (
        <Text style={styles.menuTitle} numberOfLines={1}>
          {title}
        </Text>
      )}
      {viewMode === 'list' && (
        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 5,
    backgroundColor: '#fff',
  },
  column: {
    margin: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 30,
    alignItems:'center',
    justifyContent: 'center',
    backgroundColor: '#e7ecff',
    marginBottom: 6,
    marginRight: 10,
  },
  icon: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },
  menuTitle: {
    fontSize: 12,
    color: '#111827',
    fontWeight: '500',
  },
  textWrap: { flex: 1 },
  title: { fontSize: 14, color: '#111827', fontWeight: '700' },
  subtitle: { fontSize: 12, color: '#6B7280', marginTop: 2 },
});
