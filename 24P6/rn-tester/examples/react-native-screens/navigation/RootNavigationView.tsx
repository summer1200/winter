import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View, StyleSheet } from 'react-native';
import HomeNavigation from './HomeNavigation';

interface IProps { }

const Stack = createStackNavigator()

const RootNavigation: FC<IProps> = () => {
  return (
    <View style={styles.container}>
      <Stack.Navigator screenOptions={{
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,

      }}>
        <Stack.Screen name='HomeNavigation' component={HomeNavigation} />
      </Stack.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

export default RootNavigation;
