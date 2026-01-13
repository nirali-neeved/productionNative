import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useCart } from "../components/CartContext";
import { CartScreen } from "../screens/CartScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import HomeStackNavigator from "./HomeStackNavigator";

const Tab = createBottomTabNavigator();

export const MainTabNavigator=()=> {
    const {getItemsCount} = useCart();
    const cartCount = getItemsCount();
    
    return (
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2563eb',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: {height: 60, paddingBottom: 8},
          tabBarLabelStyle: {fontSize: 12, fontWeight: '600'},
        }}>
        <Tab.Screen 
          name="Home" 
          component={HomeStackNavigator}
         
        />
        <Tab.Screen 
          name="Cart" 
          component={CartScreen}
          
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          
        />
      </Tab.Navigator>
    );
  }