import React from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Pressable } from 'react-native';
import Section from '../components/Section';
import { Ionicons } from '@expo/vector-icons';
import Octicons from 'react-native-vector-icons/Octicons';

const DATA = [
  {
    title: 'WORK',
    data: [
      {
        key: 'approve',
        icon: require('../assets/image.png'),
        title: 'Approve Now',
        subtitle:
          'Notify managers of pending requests and allow managers to approve/reject requests from internal tools',
      },
      {
        key: 'reward',
        icon: require('../assets/reward.png'),
        title: 'Reward',
        subtitle:
          'Send colleagues a thank you note or reward Gold for exceptional contribution',
      },
      {
        key: 'discipline',
        icon: require('../assets/discipline.png'),
        title: 'Discipline',
        subtitle:
          'Send a discipline warning to subordinates for violations of codes of conduct',
      },
      {
        key: 'learning',
        icon: require('../assets/learning.png'),
        title: 'Learning',
        subtitle: 'Mandatory/registered/suggested courses; check-in & feedback',
      },
      {
        key: 'tasks',
        icon: require('../assets/mytasks.png'),
        title: 'My Tasks',
        subtitle: 'View & track your tasks',
      },
    ],
  },
  {
    title: 'UTILITIES',
    data: [
      {
        key: 'care',
        icon: require('../assets/fptcare.png'),
        title: 'FPT Care',
        subtitle: 'FPT Care',
      },
      {
        key: 'events',
        icon: require('../assets/event.png'),
        title: 'Events',
        subtitle: 'Company events & activities',
      },
      {
        key: 'survey',
        icon: require('../assets/survey.png'),
        title: 'Survey',
        subtitle:
          'Conduct and collect responses for company-wide or department-wide surveys',
      },
      {
        key: 'dating',
        icon: require('../assets/dating.png'),
        title: 'FPT Dating',
        subtitle: 'Dating feature',
      },
      {
        key: 'payslip',
        icon: require('../assets/payslip.png'),
        title: 'Payslip',
        subtitle: 'Payslip',
      },
      {
        key: 'birthday',
        icon: require('../assets/birthday.png'),
        title: 'Birthday',
        subtitle:
          "Your birthday is a special moment. We're very happy to send the best wishes for you. Colleagues can send you birthday wishes on myFPT",
      },
    ],
  },
  {
    title: 'NEWS',
    data: [
      {
        key: 'news',
        icon: require('../assets/news.png'),
        title: 'News',
        subtitle:
          'A collection of latest news and notable events around the company',
      },
      {
        key: 'star',
        icon: require('../assets/star.png'),
        title: 'Star Ave',
        subtitle:
          'Recognise notable achievements within a business unit or within FPT',
      },
    ],
  },
  {
    title: 'WIKI',
    data: [
      {
        key: 'employee',
        icon: require('../assets/employee.png'),
        title: 'Employee Info',
        subtitle:
          'Basic, non-confidential employee information (name, gender, department, etc.)',
      },
    ],
  },
  {
    title: 'GAME',
    data: [
      {
        key: 'game',
        icon: require('../assets/game.png'),
        title: 'Game',
        subtitle: 'Community-engaging games with Gold as rewards',
      },
    ],
  },
];

export default function AllAppScreen() {
  const [search, setSearch] = React.useState('');
  const [viewMode, setViewMode] = React.useState('list');

  const filtered = React.useMemo(() => {
    if (!search.trim()) return DATA;
    const lower = search.toLowerCase();
    return DATA.map((s) => ({
      ...s,
      data: s.data.filter(
        (i) =>
          i.title.toLowerCase().includes(lower) ||
          (i.subtitle || '').toLowerCase().includes(lower)
      ),
    })).filter((s) => s.data.length > 0);
  }, [search]);

  const renderSection = (item, viewMode) => (
    <Section title={item.title} data={item.data} viewMode={viewMode}/>
  );

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.header}>
          <View style={styles.searchWrap}>
            <Ionicons name="search" style={styles.searchIcon} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Type feature's name"
              placeholderTextColor="#9AA0A6"
              style={styles.search}
              onFocus={(e) => {
                setFocused(true);
                props.onFocus?.(e);
              }}
            />
          </View>
          <Pressable onPress={() => setViewMode(viewMode === 'list' ? 'menu' : 'list')}>
            {viewMode === 'list' ? 
            <Octicons name="apps" color="#000" size={24} /> : 
            <Ionicons name="list" color="#000" size={24} />}
          </Pressable>
        </View>
        <Text style={styles.title}>All Apps</Text>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(s) => s.title}
        renderItem={({item}) => renderSection(item, viewMode)}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', paddingTop: 50 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  searchWrap: {
    flex: 1,
    margin: 12,
    borderRadius: 3,
    backgroundColor: '#e8e6e8',
    flexDirection: 'row',
  },
  searchIcon: {
    fontSize: 20,
    color: '#b6b6b5',
    margin: 5,
  },
  search: {
    backgroundColor: '#e8e6e8',
    borderRadius: 5,
    padding: 'auto',
    fontSize: 14,
    outlineStyle: 'none',
  },
  title: { fontSize: 18, color: '#111827', fontWeight: '700', margin: 15 },
});
