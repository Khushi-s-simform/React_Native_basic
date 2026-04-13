import React from "react";
import { StyleSheet, View } from "react-native";
import { Text , Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";



const Styleprac = () => {
    return(
        <SafeAreaProvider>
            <SafeAreaView>
        <View style={[Styles.view]}>
            <Text style={Styles.text}>
                Hello 
            </Text>
        </View>
        <View style={Styles.view}>
            <Text style={Styles.text}>
              Hieeee ,
            </Text>
            <Text style={[Styles.text,{alignSelf:'flex-start',position:'relative'}]}>
              I'm khushi 
            </Text>
        </View>


<View style={{width:300,backgroundColor:'pink'}}>
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={Styles.image}
        />
        
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={[Styles.image,{alignSelf:'flex-end',position:'absolute'}]}
        />

        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={Styles.image}
        />

        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={[Styles.image,{alignSelf:'center',position:'absolute',top:70 , left:150}]}
        />
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={Styles.image}
        />
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={[Styles.image,{alignSelf:'flex-start',position:'absolute',top:140 , left:80}]}
        />
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={Styles.image}
        />

        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={[Styles.image,{alignSelf:'center',position:'absolute',top:210 , left:160}]}
        />
        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={Styles.image}
        />

        <Image
        source={require('/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg')} 
        style={[Styles.image,{alignSelf:'flex-end',position:'absolute',top:270 , left:230}]}
        />

</View>

        <View>
            
        </View>

        {/* <View style={{height:200, backgroundColor:'skyblue',display:'flex'}}>
                <View style={{backgroundColor:'yellow', flex:1}}>
                        <Text>hellllooo</Text>
                </View>
                <View style={{backgroundColor:'red', flex:2}}>
                <Text>hellllooo</Text>
                </View>
                <View style={{backgroundColor:'pink', flex:1}}>
                <Text>hellllooo</Text>
                </View>
                <View style={{backgroundColor:'orange', flex:1}}>
                <Text>hellllooo</Text>
                </View>
        </View> */}


        
            </SafeAreaView>
        </SafeAreaProvider>
    )
    
}


const Styles = StyleSheet.create({

    view : {
        justifyContent: "center",
         alignContent: "center" , 
         backgroundColor:'pink' , 
         padding:20,
         margin:20,
         flexDirection:'column',
         borderColor:'black',
         borderWidth:5,
         borderRadius:40,
    },
    text : {
        fontSize : 16 ,
        color : 'black',
        padding:10,
        
    },
    image : {
        width: 50 ,
        height:50 ,
        borderRadius:10,
        margin:10
    }

})


export default Styleprac;