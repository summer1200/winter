import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwiperFlatlistWithHandler from './SwiperFlatlistWithHandler';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SwiperFlatlistWithHandler />
      </View>
    </SafeAreaView>
  );
};
export default App;
