import React from 'react';
import { View, Text, Button } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';
import BottomTabs from './BottomTabs';
import BottomTabsCustom from './BottomTabsCustom';
import MaterialTopTabs from './MaterialTopTabs';
import MaterialTopCustomTabs from './MaterialTopCustomTabs';

const HomeScreen = ({ navigation }) => (
  <View style={styles.home}>
    <Text style={styles.labelText}>React Navigation Tabs</Text>
    <View style={styles.buttonMargin}></View>
    <Button
      title="createMaterialTopTabNavigator"
      onPress={() => navigation.navigate('Top')}></Button>
    <View style={styles.buttonMargin}></View>
    <Button
      title="createMaterialTopTabNavigator custom"
      onPress={() => navigation.navigate('TopCus')}></Button>
    <View style={styles.buttonMargin}></View>
    <Button
      title="createBottomTabNavigator"
      onPress={() => {
        navigation.navigate('Bottom');
      }}></Button>
    <View style={styles.buttonMargin}></View>
    <Button
      title="createBottomTabNavigator custom"
      onPress={() => navigation.navigate('BottomCus')}></Button>
  </View>
);

const AppNavigator = createSwitchNavigator(
  {
    Home: {
      screen: HomeScreen,
    },
    Bottom: {
      screen: BottomTabs,
    },
    BottomCus: {
      screen: BottomTabsCustom,
    },
    Top: {
      screen: MaterialTopTabs,
    },
    TopCus: {
      screen: MaterialTopCustomTabs,
    },
  },
  {
    initialRouteName: 'Home',
  },
);

const Navigator = createAppContainer(AppNavigator);

const tabsDemo = () => {
  return (
    <View style={styles.container}>
      <Navigator />
      <View style={styles.buttonContainer}></View>
    </View>
  );
};

const styles = {
  home: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonMargin: {
    marginTop: 20,
    height: 10,
  },
  labelText: {
    color: '#265abbff',
    fontSize: 20,
  },
  container: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute' as const,
    bottom: 60,
    right: 20,
  },
};

<<<<<<< HEAD
=======

>>>>>>> 6c532e3ab731995ffa1a7edd8302f2b916b97622
export default tabsDemo