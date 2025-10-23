import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ViewabilityConfig from './ViewabilityConfig';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <ViewabilityConfig />
      </View>
    </SafeAreaView>
  );
};

export default App;