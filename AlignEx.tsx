import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View } from "react-native";
import { Text } from "react-native";


export const AlignExample = () => {
    return(
<SafeAreaProvider>
    <SafeAreaView>
        <View style={{alignItems:'center'}}>
        <View style={{backgroundColor:'skyblue' , height:100 , width:100 , justifyContent:'center' ,alignSelf:'flex-end' , alignItems:'flex-end'} }>
            <Text style={{alignContent:'center'}}>hello</Text>
            <Text>Hiiii</Text>
        </View>
        <View style={{backgroundColor:'pink' , height:100 , width:100 , justifyContent:'center' , alignSelf:'flex-start'}}>
        <Text>hello</Text>
        </View>
        <View style={{backgroundColor:'green' , height:100 , width:100 , justifyContent:'center' , alignItems:'center'}}>
        <Text>hello</Text>
        </View>
        </View>
    </SafeAreaView>
</SafeAreaProvider>

    )
}