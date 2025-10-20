import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwiperVer from './SwiperFlatlistWithHandlerVerticalDemo';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <SwiperVer />
      </View>
    </SafeAreaView>
  );
};

export default App;
