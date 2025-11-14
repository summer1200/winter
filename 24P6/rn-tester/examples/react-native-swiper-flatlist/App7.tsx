import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnChangedIndexDemo from './onChangedIndexDemo';

function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <OnChangedIndexDemo />
      </View>
    </SafeAreaView>
  );
};

export default App;