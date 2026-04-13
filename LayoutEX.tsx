import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    Dimensions,
    Platform,
    useWindowDimensions,
    Pressable
} from 'react-native';
import { Button } from 'react-native';

const LayoutExample = () => {
    const { width, height } = useWindowDimensions();

    const isSmallDevice = width < 600;

    return (
        <>

            <View
                style={[
                    styles.card,
                    {
                        width: isSmallDevice
                            ? width * 0.9
                            : width * 0.7,

                        flexDirection: isSmallDevice ? 'column' : 'row',
                        alignSelf: 'center',
                        marginVertical: isSmallDevice ? 20 : 40
                    }
                ]}
            >
                {/* IMAGE */}
                <Image
                    source={{ uri: `https://picsum.photos/600/400` }}
                    style={{
                        width: isSmallDevice ? '100%' : '40%',
                        height: height * 0.25,
                        borderTopLeftRadius: isSmallDevice ? 10 : 15,
                        borderTopRightRadius: isSmallDevice ? 10 : 0,
                        borderBottomLeftRadius: isSmallDevice ? 0 : 15,
                    }}
                />

                {/* CONTENT */}
                <View style={[styles.content, { margin: isSmallDevice ? 15 : 25 ,flexShrink:1}]}>
                    <Text style={[styles.title, { fontSize: isSmallDevice ? 20 : 35 }]}>Product Title</Text>
                    <View style={{ flexDirection: 'row', justifyContent:'space-between' }}>
                        <View style={{flexShrink:1 ,backgroundColor:'red'}}>


                            <Text style={[styles.description, {fontSize: isSmallDevice ? 12 : 25 }]}>
                                This is a sample product This This is a sample product ThisThis is a sample product ThisThis is a sample product ThisThis is a sample product This
                            </Text>
                            <Text style={[styles.description, { fontSize: isSmallDevice ? 12 : 25 }]}>
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                                This is 
                            </Text>
                        </View>
                        <View style={{ height: 50, width: 50,backgroundColor: 'yellow',alignContent:'flex-start' }} />
                    </View>
                
                    <Text style={styles.price}>$99</Text>
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    content: {

    },
    title: {
        fontWeight: 'bold',
        marginVertical: 5
    },
    description: {
        // flex: 1
    },
    price: {

    },
    card: {
        backgroundColor: '#5F89DE',
        borderRadius: Platform.OS === 'android' ? 10 : 15,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOpacity: 10,
                shadowRadius: 10,
            },
            android: {
                elevation: 100,

            }
        })
    }
})
export default LayoutExample;