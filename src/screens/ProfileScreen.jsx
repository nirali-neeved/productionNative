import { View, Text, TouchableOpacity, Alert } from 'react-native';
export const ProfileScreen=() =>{
  
  return (
    <View className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl">User Profile</Text>
      
      <TouchableOpacity 
        className="bg-white p-4 rounded-xl shadow-md mb-2 flex-row items-center"
        onPress={() => Alert.alert('Orders', 'Coming soon!')}>
        <Text className="flex-1 text-lg font-semibold">My Orders</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        className="bg-white p-4 rounded-xl shadow-md mb-2 flex-row items-center"
        onPress={() => Alert.alert('Settings', 'Coming soon!')}>
        <Text className="flex-1 text-lg font-semibold">Settings</Text>
      </TouchableOpacity>
      
    </View>
  );
}