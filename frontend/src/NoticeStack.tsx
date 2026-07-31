import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NoticeListScreen from './screens/NoticeListScreen';
import NoticeDetailScreen from './screens/NoticeDetailScreen';

const Stack = createNativeStackNavigator();

export default function NoticeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="NoticeList"
        component={NoticeListScreen}
        options={{ title: '공지' }}
      />
      <Stack.Screen
        name="NoticeDetail"
        component={NoticeDetailScreen}
        options={{ title: '공지 상세' }}
      />
    </Stack.Navigator>
  );
}