import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import Home from '../Screens/Home'
import Cart from '../Screens/Cart'
import Search from '../Screens/Search'
import Icon from 'react-native-vector-icons/Ionicons'
const Tab = createBottomTabNavigator()
const getTabBarIcons = (routeName, focused, color, size) => {
  let iconName;
  if (routeName === 'Home') {
    iconName = focused ? 'home' : 'home-outline';
  }
  else if
    (routeName === 'Cart') {
    iconName = focused ? 'cart' : 'cart-outline';
  } else if (routeName === 'Search') {
    iconName = focused ? 'search' : 'search-outline';
  }
  return <Icon name={iconName} size={size} color={color} />
}
const BottomTab = () => {
  return (
    <Tab.Navigator screenOptions={({route}) => ({
      tabBarIcon: ({ focused, color, size }) =>
        getTabBarIcons(route.name, focused, color, size),
      tabBarActiveTintColor:'red',
      tabBarInactiveTintColor:'gray',
      tabBarStyle:{
        
        height:84
      }
    })}>

      <Tab.Screen name='Home' component={Home} 
        options={{
          headerShown:false
        }}/>
      <Tab.Screen name='Cart' component={Cart} />
      <Tab.Screen name='Search' component={Search} />

    </Tab.Navigator>
  )
}


export default BottomTab

