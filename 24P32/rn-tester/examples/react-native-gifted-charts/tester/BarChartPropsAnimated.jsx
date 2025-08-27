import React from 'react';
import {
  StatusBar,
  View,
} from 'react-native';
import { BarChartPropsAnimatedDemo } from './BarChartPropsAnimated_index'

function App() {
  return (
    <View style={{ backgroundColor: 'black' }}>
      <StatusBar barStyle="light-content" />
        <BarChartPropsAnimatedDemo />
    </View>
  );
}

export default App;