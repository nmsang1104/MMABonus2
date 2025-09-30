import { View, Text, FlatList, StyleSheet } from 'react-native';
import ListItem from './ListItem';

export default function Section({ title, data, viewMode }) {
  const renderItem = ({ item }) => (
    <ListItem icon={item.icon} title={item.title} subtitle={item.subtitle} viewMode={viewMode}/>
  );

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{title}</Text>
      </View>

      {viewMode === 'list' ? <FlatList
        data={data}
        keyExtractor={(it) => it.key}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
      /> : 
      <FlatList
        key={viewMode}
        data={data}
        style={styles.grid}
        numColumns={4}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { 
    backgroundColor: '#F3F4F6',
    flex: 1 
  },
  grid: {
    backgroundColor: 'white',
    display: 'grid',
    width: '100vw',
    flex: 1
  },
  header: { paddingHorizontal: 16, paddingVertical: 8 },
  headerText: { fontSize: 11, color: '#6B7280', fontWeight: '700' },
  sep: { height: 1, backgroundColor: '#E5E7EB' },
});
