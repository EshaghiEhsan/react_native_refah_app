import React,{useState,useEffect} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  I18nManager
} from 'react-native';
import {SIZES} from '../constants'

import { createDrawerNavigator } from '@react-navigation/drawer';
import {DrawerContent} from '../components'
import {
    HomeScreen,Rabi,Harkat,Ofogh,Pharma,MehrSalamat
  } from "../screens";

const Drawer = createDrawerNavigator();

const DrawerNavigator=()=>{
    return(

        <Drawer.Navigator screenOptions={{headerShown: false}} initialRouteName="Order" drawerPosition={I18nManager.isRTL?"right":"left"}
           drawerContent={(props) => <DrawerContent {...props}/>}>
            <Drawer.Screen name="HomeScreen" component={HomeScreen} />
            <Drawer.Screen name="Rabi" component={Rabi} />
            <Drawer.Screen name="Harkat" component={Harkat} />
            <Drawer.Screen name="Ofogh" component={Ofogh} />
            <Drawer.Screen name="Pharma" component={Pharma} />
            <Drawer.Screen name="MehrSalamat" component={MehrSalamat} />
        </Drawer.Navigator>
    )
}

export default DrawerNavigator
