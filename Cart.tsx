import { View, Text, Pressable, useWindowDimensions } from 'react-native'
import React, { useState } from 'react'
import DarkMode from './DarkMode'
import { FlatList } from 'react-native'
import { StyleSheet } from 'react-native'
import { Image } from 'react-native'

type product = {
    id : string ,
    name : string ,
    quantity : number,
   /*  image : string */
   price : number
}

const InitialProducts : product[] = [
    { id : "1" , name : 'Laptop' , quantity : 0 , price : 50000},
    { id : "2" , name : 'Headphone' , quantity : 0 , price : 2000 },
    { id : "3" , name : 'Mobile' , quantity : 0 , price : 30000}
]

const productImages: { [key: string]: any } = {
    Laptop: require("/Users/khushi.shah/Desktop/React_native_prac/MyApp/assests/LaptopPic.png"),
    Headphone: require("/Users/khushi.shah/Desktop/React_native_prac/MyApp/assests/Headphone.png"),
    Mobile: require("/Users/khushi.shah/Desktop/React_native_prac/MyApp/assests/image copy.png"),
  };

const Cart = () => {
    const [products , setProducts] = useState<product[]>(InitialProducts);
    const [darkMode, setDarkMode] = useState<boolean>(false);
    const { width, height, scale, fontScale } = useWindowDimensions();
    const isTablet = width > 600;

    // Update Quantity
    const updateQuantity = (id: string, type: "inc" | "dec") => {
        setProducts((prev) =>
          prev.map((item) => {
            if (item.id === id) {
              let newQty =
                type === "inc" ? item.quantity + 1 : item.quantity - 1;
    
              if (newQty < 0) newQty = 0;
    
              return { ...item, quantity: newQty };
            }
            return item;
          })
        );
      };

      // Total Quantity
      const TotalItem = products.reduce((sum , item) => sum + item.quantity , 0);

    // Total Amount
      const totalAmount = products.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
      );

      const theme = darkMode
      ? { bg: "#000", text: "#fff", card: "#222" }
      : { bg: "#fff", text: "#000", card: "#f2f2f2" };

      return (
        <View style={[styles.container, { backgroundColor: theme.bg , flex:1 ,  width: isTablet ? 500 : "100%"}]}>
          
          <Pressable onPress={() => setDarkMode(!darkMode)}>
            <Text style={{ color: theme.text , alignSelf:'flex-end' , fontSize:20}}>
              {darkMode ? "🌙 Dark" : "☀️ Light"}
            </Text>
          </Pressable>
    
          <Text style={[styles.total, { color: theme.text , marginBottom:20}]}>
            🛒 Total Items: {TotalItem}
          </Text>

          
    
          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.card,
                  { backgroundColor: theme.card },
                ]}
              >
                <Text style={{ color: theme.text , fontWeight:"bold" }}>
                  {item.name}
                </Text>

                <Text style={{ color: theme.text }}>
                ₹{item.price}
                </Text>

                <Text style={{ color: theme.text }}>
                Total: ₹{item.price * item.quantity}
                </Text>


                <Image
                source={productImages[item.name]}
                style={{
                    height: 120,
                    width: 120,
                    position: "absolute",
                    right: 10,
                    borderRadius:30,
                    alignSelf:'center'
                }}
                    />  
    
                <View style={styles.row}>
                  <Pressable
                    style={styles.btn}
                    onPress={() => updateQuantity(item.id, "dec")}
                  >
                    <Text>➖</Text>
                  </Pressable>
    
                  <Text style={{ color: theme.text }}>
                    {item.quantity}
                  </Text>
    
                  <Pressable
                    style={styles.btn}
                    onPress={() => updateQuantity(item.id, "inc")}
                  >
                    <Text>➕</Text>
                  </Pressable>

                  
                </View>
              </View>
            )}
          />
          <View style={{ marginTop: 10 }}>
         <Text style={{ fontSize: 24, color: theme.text }}>
            💰 Total Amount: ₹{totalAmount}
        </Text>
    </View>
        </View>
      );
    };
export default Cart;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
    total: {
      fontSize: 18,
      marginVertical: 10,
    },
    card: {
      padding: 15,
      marginBottom: 10,
      borderRadius: 6,
      position:'relative'
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginTop: 10,
    },
    btn: {
      backgroundColor: "#ddd",
      padding: 8,
      borderRadius: 6,
    },
  });