import './global.css'
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { CartProvider } from './src/components/CartContext';
import { RootNavigator } from './src/navigation/RootNavigator';

const App = () => {
  return (
      <CartProvider>
        <NavigationContainer>
          <RootNavigator/>
        </NavigationContainer>
      </CartProvider>
  );
};

export default App;