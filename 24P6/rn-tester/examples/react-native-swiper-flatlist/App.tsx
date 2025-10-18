import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwiperFlatlist from './SwiperFlatlist';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SwiperFlatlist />
      </View>
    </SafeAreaView>
  );
};

export default App;