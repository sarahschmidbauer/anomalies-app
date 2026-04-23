import { Tabs } from 'expo-router';
import { Entypo, EvilIcons, Ionicons, SimpleLineIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors'; 


export default function Layout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                
                tabBarStyle: {
                    backgroundColor: Colors.backgroundSecondary,
                    paddingTop: 8,
                    paddingBottom: 8,
                    borderTopWidth: 0  // removes the top divider
                },
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: Colors.textSecondary,
                tabBarLabelPosition: 'below-icon',
                tabBarActiveBackgroundColor: '#3996a7f1',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="new"
                options={{
                    title: 'New',
                    tabBarIcon: ({ color, size }) => (
                        <SimpleLineIcons name="plus" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="myanomalies"
                options={{
                    title: 'My Anomalies',
                    tabBarIcon: ({ color, size }) => (
                        <Entypo name="list" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({ color, size }) => (
                        <EvilIcons name="search" color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    );
}

