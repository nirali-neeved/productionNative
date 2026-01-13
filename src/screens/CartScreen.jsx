import { useCart } from "../components/CartContext";
import { View, Text, TouchableOpacity, FlatList} from 'react-native';

export const CartScreen = () =>{
    const {cart, removeFromCart, updateQuantity, getTotal} = useCart();
    
    const renderCartItem = ({item}) => (
      <View className="bg-white m-2 p-4 rounded-xl shadow-sm flex-row items-center">
        
        <View className="flex-1">
          <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
          <Text className="text-xl font-bold text-blue-600">₹{item.price}</Text>
        </View>
        
        <View className="flex-row items-center">
          <TouchableOpacity 
            className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
            onPress={() => updateQuantity(item.id, item.quantity - 1)}>
            <Text className="text-lg font-bold">-</Text>
          </TouchableOpacity>
          
          <Text className="mx-4 text-lg font-bold">{item.quantity}</Text>
          
          <TouchableOpacity 
            className="bg-blue-600 w-8 h-8 rounded-full items-center justify-center"
            onPress={() => updateQuantity(item.id, item.quantity + 1)}>
            <Text className="text-lg font-bold text-white">+</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          className="ml-4"
          onPress={() => removeFromCart(item.id)}>
          <Text className="text-2xl">Delete</Text>
        </TouchableOpacity>
      </View>
    );
    
    if (cart.length === 0) {
      return (
        <View className="flex-1 justify-center items-center bg-gray-100">
          <Text className="text-2xl font-bold text-gray-700 mb-2">Cart is Empty</Text>
          <Text className="text-gray-500">Add some products!</Text>
        </View>
      );
    }
    
    return (
      <View className="flex-1 bg-gray-100">
        <FlatList
          data={cart}
          renderItem={renderCartItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{padding: 8}}
        />
        
        <View className="bg-white p-6 border-t-2 border-gray-200">
          <View className="flex-row justify-between mb-4">
            <Text className="text-xl font-bold text-gray-900">Total:</Text>
            <Text className="text-2xl font-bold text-blue-600">
              ₹{getTotal()}
            </Text>
          </View>
          
        </View>
      </View>
    );
  }