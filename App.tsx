/* eslint-disable space-infix-ops */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  Text,
  View,
} from 'react-native';

import {
  HomeScreen
} from "./screens";

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NavigationContainer } from '@react-navigation/native';
import DrawerNavigator from './navigation/DrawerNavigator'

const Stack = createNativeStackNavigator();



const App=()=>{
 

  return (
    <NavigationContainer>
    
      <Stack.Navigator screenOptions={{
                    headerShown: false
                }}
                initialRouteName={'HomeScreen'}
            >
        <Stack.Screen name="drawerNavigator" component={DrawerNavigator} />
        {/* <Stack.Screen name="HomeScreen" component={HomeScreen} /> */}
      </Stack.Navigator>


    </NavigationContainer>
  );
}



export default App;
