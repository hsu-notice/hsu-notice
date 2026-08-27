import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS } from './theme';

import NoticeStack from './NoticeStack';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import KeywordScreen from './screens/KeywordScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const tabIcon = (emoji: string) => () => <Text style={{ fontSize: 18 }}>{emoji}</Text>;

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
          initialRouteName="Home"
          screenOptions={{
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: '#999',
            headerTitleStyle: { color: COLORS.text },
          }}
        >
        <Tab.Screen
          name="Notices"
          component={NoticeStack}
          options={{ title: '공지', headerShown: false, tabBarIcon: tabIcon('📋') }}
        />
        <Tab.Screen
          name="Keyword"
          component={KeywordScreen}
          options={{ title: '키워드', tabBarIcon: tabIcon('🔖') }}
        />
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '홈', tabBarIcon: tabIcon('🏠') }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: '내 정보', tabBarIcon: tabIcon('👤') }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: '설정', tabBarIcon: tabIcon('⚙️') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}