// import './shims'

import React from 'react';
import "react-native-gesture-handler";
import { Platform, UIManager } from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView, ScrollView } from 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';

import Basic from "./screens/Basic";
import BasicCompare from './screens/BasicCompare';
import Swipeable from "./screens/Swipeable";
import HitSlop from './screens/HitSlop';
import Horizontal from "./screens/Horizontal";
import Debug from './screens/Debug'

import NestedBasic from './screens/NestedBasic'
import NestedBasicCompare from './screens/NestedBasicCompare'
import NestedHitSlop from './screens/NestedHitSlop'
import NestedDebug from "./screens/NestedDebug";


if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
}

import { View, Text, Button } from 'react-native';

const Stack = createStackNavigator();

class Home extends React.Component {
    onPress1 = () => {
        this.props.navigation.navigate('Basic');
    }
    onPress2 = () => {
        this.props.navigation.navigate('BasicCompare');
    }
    onPress3 = () => {
        this.props.navigation.navigate('HitSlop');
    }
    onPress4 = () => {
        this.props.navigation.navigate('Debug');
    }
    onPress5 = () => {
        this.props.navigation.navigate('Swipeable');
    }
    onPress6 = () => {
        this.props.navigation.navigate('Horizontal');
    }

    onPress11 = () => {
        this.props.navigation.navigate('NestedBasic');
    }
    onPress12 = () => {
        this.props.navigation.navigate('NestedBasicCompare');
    }
    onPress13 = () => {
        this.props.navigation.navigate('NestedHitSlop');
    }
    onPress15 = () => {
        this.props.navigation.navigate('NestedDebug');
    }




    render() {
        return (
            <View style={{padding:14}}>
                <View style={{height:40}}>
                    <Button title="Basic"  onPress={this.onPress1}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="BasicCompare"  onPress={this.onPress2}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="HitSlop"  onPress={this.onPress3}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="Debug"  onPress={this.onPress4}></Button>
                </View>
                 <View style={{height:40,marginTop:6}}>
                    <Button title="Swipeable源库demo"  onPress={this.onPress5}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="Horizontal源库demo"  onPress={this.onPress6}></Button>
                </View>



                <View style={{height:40,marginTop:6}}>
                    <Button title="NestedBasic"  onPress={this.onPress11}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="NestedBasicCompare"  onPress={this.onPress12}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="NestedHitSlop"  onPress={this.onPress13}></Button>
                </View>
                <View style={{height:40,marginTop:6}}>
                    <Button title="NestedDebug"  onPress={this.onPress15}></Button>
                </View>
                
            </View>
        );
    }
};

class App extends React.Component {
    render() {
        return (
            <GestureHandlerRootView style={{ flex: 1, backgroundColor: 'seashell' }}>
                <SafeAreaProvider>
                    <NavigationContainer >
                        <Stack.Navigator initialRouteName="draggleList">
                            <Stack.Screen name="draggleList" component={Home} />
                            <Stack.Screen name="Basic" component={Basic} />
                            <Stack.Screen name="BasicCompare" component={BasicCompare} />
                            <Stack.Screen name="HitSlop" component={HitSlop} />
                            <Stack.Screen name="Debug" component={Debug} />
                            <Stack.Screen name="Swipeable" component={Swipeable} />
                            <Stack.Screen name="Horizontal" component={Horizontal} />
                            
                            
                            <Stack.Screen name="NestedBasic" component={NestedBasic} />
                            <Stack.Screen name="NestedBasicCompare" component={NestedBasicCompare} />
                            <Stack.Screen name="NestedHitSlop" component={NestedHitSlop} />
                            <Stack.Screen name="NestedDebug" component={NestedDebug} />
                            
                        </Stack.Navigator>
                    </NavigationContainer>
                </SafeAreaProvider>
            </GestureHandlerRootView>
        );
    }
}


// export default App;

export default {
    displayName: 'react-native-draggable-flatlist',
    framework: 'React',
    category: 'UI',
    title: 'react-native-draggable-flatlist',
    documentationURL: 'react-native-draggable-flatlist',
    description: '',
    examples: [
        {
            title: 'react-native-draggable-flatlist',
            render: function (): any {
                return <App />;
            },
        },
    ],
};