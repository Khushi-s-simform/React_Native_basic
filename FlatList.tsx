import React, {useState} from "react";
import { FlatList , Text ,  TouchableOpacity , StyleSheet} from "react-native";

const DATA = [
    {id:'1' , title:'item 1'},
    {id:'2' , title:'item 2'},
    {id:'3' , title:'item 3'},
    {id:'4' , title:'item 4'},
    {id:'5' , title:'item 5'},
    {id:'6' , title:'item 6'},
    {id:'7' , title:'item 7'},
    
];

export default function FlatListexmp(){
    const[selectedID , setSelectedID] = useState('');

    return(
        <FlatList
        data={DATA}
        extraData={selectedID}
        keyExtractor={(item)=>item.id}
        renderItem={({item}) => (
            <TouchableOpacity onPress={() => setSelectedID(item.id)}>
                <Text
                style ={[
                    styles.item ,
                    {
                        color:item.id === selectedID ? 'red' : 'black'
                    }
                ]}>
                    {item.id}
                </Text>
            </TouchableOpacity>
        )}
        />
    )
}

const styles = StyleSheet.create({
    item: {
        padding: 20,
        fontSize: 50
    }
})