import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {colors} from '../theme/colors';
import {DashboardScreen} from '../screens/DashboardScreen';
import {InventoryMenuScreen} from '../screens/InventoryMenuScreen';
import {InventoryReportDetailScreen} from '../screens/InventoryReportDetailScreen';
import {InventoryReportReviewScreen} from '../screens/InventoryReportReviewScreen';
import {InventoryReportsListScreen} from '../screens/InventoryReportsListScreen';
import {InventoryScreen} from '../screens/InventoryScreen';
import {StartInventoryScreen} from '../screens/StartInventoryScreen';
import {SalesMenuScreen} from '../screens/SalesMenuScreen';
import {SalesReportDetailScreen} from '../screens/SalesReportDetailScreen';
import {SalesReportsListScreen} from '../screens/SalesReportsListScreen';
import {SalesScreen} from '../screens/SalesScreen';
import type {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: colors.background},
        }}>
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="InventoryMenu" component={InventoryMenuScreen} />
        <Stack.Screen name="StartInventory" component={StartInventoryScreen} />
        <Stack.Screen name="SalesMenu" component={SalesMenuScreen} />
        <Stack.Screen name="Inventory" component={InventoryScreen} />
        <Stack.Screen
          name="InventoryReportReview"
          component={InventoryReportReviewScreen}
        />
        <Stack.Screen
          name="InventoryReportsList"
          component={InventoryReportsListScreen}
        />
        <Stack.Screen
          name="InventoryReportDetail"
          component={InventoryReportDetailScreen}
        />
        <Stack.Screen name="Sales" component={SalesScreen} />
        <Stack.Screen
          name="SalesReportsList"
          component={SalesReportsListScreen}
        />
        <Stack.Screen
          name="SalesReportDetail"
          component={SalesReportDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
