import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AllAppsScreen from '../screens/AllApp';
import ProfileScreen from '../screens/Profile';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1E88E5',
        tabBarInactiveTintColor: '#9AA0A6',
        tabBarIcon: ({ focused, size, color }) => {
          const name = route.name;
          if (name === 'Home') {
            return <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />;
          }
          if (name === 'AllApps') {
            return <MaterialCommunityIcons name={focused ? 'folder-open' : 'folder'} size={size} color={color} />;
          }
          if (name === 'Gold') {
            return <Ionicons name={focused ? 'trophy' : 'trophy-outline'} size={size} color={color} />;
          }
          if (name === 'Game') {
            return <Ionicons name={focused ? 'game-controller' : 'game-controller-outline'} size={size} color={color} />;
          }
          if (name === 'Profile') {
            return <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />;
          }
          return null;
        },
      })}
    >
  
      <Tab.Screen
        name="Home"
        component={AllAppsScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="AllApps"
        component={AllAppsScreen}
        options={{ title: 'All Apps' }}
      />
      <Tab.Screen
        name="Gold"
        component={AllAppsScreen}
        options={{ title: 'Gold' }}
      />
      <Tab.Screen
        name="Game"
        component={AllAppsScreen}
        options={{ title: 'Game' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
