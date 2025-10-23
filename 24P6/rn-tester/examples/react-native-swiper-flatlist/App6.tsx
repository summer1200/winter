import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import UseReactNativeGestureHandlerDemo from './UseReactNativeGestureHandlerDemo';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <UseReactNativeGestureHandlerDemo />
      </View>
    </SafeAreaView>
  );
};

export default App;