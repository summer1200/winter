import React from 'react';
import { View, Text, Button } from 'react-native';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';
import BottomTabs from '../src/BottomTabs';
import BottomTabsCustom from '../src/BottomTabsCustom';
import MaterialTopTabs from '../src/MaterialTopTabs';
import MaterialTopCustomTabs from '../src/MaterialTopCustomTabs';
import { Tester, TestCase, TestSuite } from '@rnoh/testerino';

export const HomeScreen = ({ navigation }) => (
  <View style={styles.home}>
    <Tester>
      <TestSuite name="tabs">
        <Text style={styles.labelText}>React Navigation Tabs</Text>
        <View style={styles.buttonMargin}></View>
        <TestCase itShould={'createMaterialTopTabNavigator'}>
          <Button
            title="createMaterialTopTabNavigator"
            onPress={() => navigation.navigate('Top')}/>
        </TestCase>
        <View style={styles.buttonMargin}></View>
        <TestCase itShould={'createMaterialTopTabNavigator custom'}>
          <Button
            title="createMaterialTopTabNavigator custom"
            onPress={() => navigation.navigate('TopCus')}/>
        </TestCase>
        <View style={styles.buttonMargin}></View>
        <TestCase itShould={'createBottomTabNavigator'}>
          <Button
            title="createBottomTabNavigator"
            onPress={() => {
              navigation.navigate('Bottom');
            }}/>
        </TestCase>
        <View style={styles.buttonMargin}></View>
        <TestCase itShould={'createBottomTabNavigator custom'}>
          <Button
            title="createBottomTabNavigator custom"
            onPress={() => navigation.navigate('BottomCus')}/>
        </TestCase>
      </TestSuite>
    </Tester>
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

const TabsDemo = () => {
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

export const displayName = 'react-navigation-tabs';
export const framework = 'React';
export const category = 'UI';
export const title = 'react-navigation-tabs';
export const documentationURL = 'https://gitee.com/react-native-oh-library/usage-docs/blob/master/zh-cn/react-navigation-tabs.md';
export const description = 'react-navigation-tabs';

export const examples = [
  {
    title: 'react-navigation-tabs',
    render: function (): any {
      return <TabsDemo />;
    },
  },
];