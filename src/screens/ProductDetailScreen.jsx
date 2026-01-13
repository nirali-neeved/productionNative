import { useCart } from "../components/CartContext";
import { View, Text, TouchableOpacity } from 'react-native';

export const ProductDetailScreen=({route, navigation}) =>{
  const {product} = route.params;
  const {addToCart} = useCart();
  
  const handleAddToCart = () => {
    addToCart(product);
  };
  
  return (
    <View className="flex-1 bg-white">
      
      <View className="p-6">
        <Text className="text-3xl font-bold text-gray-900 mb-4">
          {product.name}
        </Text>
        
        <Text className="text-4xl font-bold text-blue-600 mb-6">
          ₹{product.price}
        </Text>
        
        <View className="bg-gray-100 p-4 rounded-lg mb-6">
          <Text className="text-base text-gray-700 leading-6">
            This is a high-quality {product.name} with amazing features.
          </Text>
        </View>
        
        <TouchableOpacity 
          className="bg-blue-600 p-4 rounded-xl shadow-lg"
          onPress={handleAddToCart}>
          <Text className="text-white text-center font-bold text-lg">
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}