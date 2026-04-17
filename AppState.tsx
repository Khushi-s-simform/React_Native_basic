import React , { useState , useEffect, use } from "react";
import { Text , StyleSheet, View , AppState } from "react-native";

export default function AppStateEx () {
    const [ state , setState ] = useState(AppState.currentState)

    
    useEffect( () => {
        const subscription = AppState.addEventListener('change' , nextState => {
            console.log("App State", nextState);
            setState(nextState)
        }
        )
        return () => subscription.remove();
    },[])

    return (
        <View style={styles.container}>
          <Text style={styles.text}>Current State:</Text>
          <Text style={styles.state}>{state}</Text>
        </View>
      );
    }
    
    const styles = StyleSheet.create({
      container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
      text: { fontSize: 20 },
      state: { fontSize: 30, fontWeight: 'bold', marginTop: 10 },
    });