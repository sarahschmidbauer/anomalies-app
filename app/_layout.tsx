import { Tabs } from 'expo-router';
import { Entypo, EvilIcons, Ionicons, SimpleLineIcons } from '@expo/vector-icons';
import { AnomalyProvider } from '../context/AnomalyContext';

export default function Layout() {
    return (
        <AnomalyProvider>
        <Tabs
            screenOptions={{
                headerShown: false,
                
                tabBarStyle: {
                    backgroundColor: '#262323',
                    paddingTop: 8,
                    paddingBottom: 8,
                    borderTopWidth: 0  // removes the top divider
                },
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#696363',
                tabBarLabelPosition: 'below-icon',
                tabBarActiveBackgroundColor: '#f95b06f1',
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
        </AnomalyProvider>
    );
}

