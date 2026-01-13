import React from 'react'
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const HomeStackNavigator=()=>{
        return (
          <Stack.Navigator>
            <Stack.Screen 
              name="Home" 
              component={HomeScreen}
              options={{headerShown: false}}
            />
            <Stack.Screen 
              name="ProductDetail" 
              component={ProductDetailScreen}
              options={{title: 'Product Details'}}
            />
          </Stack.Navigator>
        );
}

export default HomeStackNavigator