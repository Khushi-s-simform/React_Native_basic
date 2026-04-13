import React, { useState } from 'react';
import { View, Text, Pressable, useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from './Theme';

const LightTheme = {
    background : '#ffffff',
    text : '#000000'
}

const DarkTheme = {
    background : "#000000",
    text : "#ffffff"
}

export default function DarkMode () {
    const StyleTheme = useColorScheme();
    const [isDark , SetIsDark ] = useState(StyleTheme === 'dark')

    const theme = isDark ? darkTheme : lightTheme;

    return (
        <View style={{flex:1 , backgroundColor:theme.background , justifyContent:'center'}}>

            <Text style={{flex:1 , color:theme.text , fontSize:20 , justifyContent:'center'}}>
                Mode : {isDark ? 'Dark Mode Enable' : 'Light Mode Enable'}
            </Text>

            <Pressable 
            onPress={() => SetIsDark(Prev => !Prev)}
            style={{margin:70 , padding:10 , backgroundColor:'white'}}
            > 
                <Text>Press for toggle</Text>
            </Pressable>
        </View>
    )
}