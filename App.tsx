import React from 'react';
import { View, Text ,Image, RefreshControl } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Example from './Viewprac';
import { ScrollView } from 'react-native';
import FlatListexmp from './FlatList';
import FlayListRandImg from './FlatList_randomImg';
import ScrollViewMasterDemo from './ScrollView';
import FlatListMasterDemo from './FlatList_example';
import SectionListMasterDemo from './SectionList';
import Login from './TextInput';
import PressableEx from './Pressable';
import PressRetentionExample from './PressRetention';
import PressableExample from './PressableExample';
import TouchableExample from './TouchableOpacity';
import Button from './Button'
import ModalExample from './modalEx';
import GestureEx from './Gesture';
import GestureExample from './Gesture_swipt';
import MixedFlatList from './MixedList';
import BubblingEx from './Bubbling';
import LoadingStateEX from './LoadingState';
import AccessibilityExample from './Assesiblity';
import Styleprac from './StylePractice';
import ResponsiveExample from './Responsive';
import { AlignExample } from './AlignEx';
import PlatformExample from './Platform';
import LayoutExample from './LayoutEX';
import WindowDim from './WindowDim';
import ResponsiveGrid from './ResponsiveGrid';
import SafeAreaEX from './SafeArea';
import DarkMode from './DarkMode';
import Cart from './Cart';
import Parent from './use_imperative/Parent';
import KeyboardEx from './KeyBoard';
import KeyboardBasic from './KeyboardBasic';
import AppStateEx from './AppState';
import LinkingExamplee from './LinkingEx';
import LinkingExample from './LinkingPrac/LinkingScreen';
import PermissionExample from './PermissionEx';
import PermissionsfolderExample from './Permissions/PermissionExample';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView  style={{ flex: 1 }}>

        <View>
      {/*   <View style={{ elevation: 10 , alignItems:'center'}}>
        <Text>Hello</Text> */}
        {/* <Text style = {{fontSize:18 , textAlign:'center' , color:'black'}}>Helloo</Text>
         */}{/* <Image
        source={{uri: '/Users/khushi.shah/Desktop/React_native_prac/MyApp/Radom_image.jpg'}} 
        style={{width: 200 , height:200 , alignSelf:'center',borderRadius:40}}
        /> */}
     {/*<ScrollView
          bounces={false}
          overScrollMode='never'
          horizontal
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
              >
        {[1,2,3,4].map((item) => (
          <Image
            key={item}
            source={require('./Radom_image.jpg')}
            style={{
              width: 200,
              height: 200,
              marginRight: 15,
              borderRadius: 20,
            }}
          />
        ))}
        </ScrollView> */}
        </View>
{/* <ScrollViewMasterDemo /> */}
<FlatListMasterDemo />
{/* <SectionListMasterDemo /> */}
{/*  <ScrollView style={{padding:20}} >
          <Text>Vertical Scroll </Text>
          <Text>hii</Text>
          <Text>hiii</Text>
          <Text>hiii</Text>  
        </ScrollView> */}


{/* -----------------------------DIFFERENT PRACTICALS-------------------------- */}

{/*   <Example /> */}
{/* <FlatListexmp /> */}
{/* <FlayListRandImg /> */}
{/* <Login /> */}
{/* <PressableEx />*/}
{/*  <PressRetentionExample /> */}
{/* <PressableExample /> */}
{/* <TouchableExample /> */}
{/* <Button />*/} 
{/* <ModalExample /> */}
{/* <GestureEx /> */}
{/* <GestureExample /> */}
{/* <MixedFlatList /> */}
{/* <BubblingEx />*/} 
{/* <LoadingStateEX />  */}
{/* <AccessibilityExample />*/}
{/* <Styleprac /> */}
{/* <ResponsiveEX /> */}
{/* <AlignExample /> */}
{/* <PlatformExample /> */}
{/* <ResponsiveExample /> */}
{/* <LayoutExample />*/}
{/* <WindowDim/> */}
{/* <ResponsiveGrid /> */}
{/* <SafeAreaEX /> */}
{/* <DarkMode /> */}
{/* <Cart /> */}
{/* <Parent />*/}
{/* <KeyboardEx /> */}
{/* <KeyboardBasic />*/}
{/* <AppStateEx /> */}
{/* <LinkingExamplee /> */}
{/* <LinkingExample />*/}
{/* <PermissionExample /> */}
{/* <PermissionsfolderExample /> */}

</SafeAreaView>

    </SafeAreaProvider>
  
  );
};

export default App;