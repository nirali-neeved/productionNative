import { useCart } from "../components/CartContext";
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

export const HomeScreen=({navigation})=> {
    const {addToCart} = useCart();
    
    const products = [
      {id: 1, name: 'Laptop', price: 50000},
      {id: 2, name: 'Phone', price: 30000},
      {id: 3, name: 'Headphones', price: 5000},
      {id: 4, name: 'Watch', price: 10000},
      {id: 5, name: 'Camera', price: 40000},
      {id: 6, name: 'Tablet', price: 25000},
    ];
    
    const renderProduct = ({item}) => (
      <View className="bg-white m-2 p-4 rounded-xl shadow-md flex-1">
        <Text className="text-lg font-bold text-gray-800 text-center mb-1">
          {item.name}
        </Text>
        <Text className="text-xl font-bold text-blue-600 text-center mb-3">
          ₹{item.price}
        </Text>
        
        <TouchableOpacity 
          className="bg-blue-600 p-3 rounded-lg"
          onPress={() => navigation.navigate('ProductDetail', {product: item})}>
          <Text className="text-white text-center font-semibold">View Details</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-blue-600 p-4 rounded-xl shadow-lg"
          onPress={()=>addToCart(item)}>
          <Text className="text-white text-center font-bold text-lg">
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    );
    
    return (
      <View className="flex-1 bg-gray-100">
        <View className="bg-blue-600 p-4">
          <Text className="text-white text-2xl font-bold">Products</Text>
        </View>
        
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{padding: 8}}
        />
      </View>
    );
  }