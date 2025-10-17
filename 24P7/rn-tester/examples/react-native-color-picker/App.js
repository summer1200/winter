import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Tester } from '@rnoh/testerino';
import { ExampleVertical } from './src/Vertical';
import { ExampleTriangle } from './src/Triangle';

const TESTER_HEADER_HEIGHT = 160; 

const examples = [
  { Component: ExampleVertical, title: 'vertical picker' },
  { Component: ExampleTriangle, title: 'triangle picker' }
];

function App() {
  const [example, setExample] = useState(null);
  const { height } = useWindowDimensions(); 

  if (example) {
    const { Component } = example;
    return (
      <Tester>
        <View style={{ minHeight: height - TESTER_HEADER_HEIGHT }}>
          <Component />
        </View>
      </Tester>
    );
  }

  return (
    <View style={styles.container}>
      {examples.map(ex => (
        <TouchableOpacity
          key={ex.title}
          style={styles.touchable}
          onPress={() => setExample(ex)}
        >
          <Text style={styles.text}>{ex.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 45,
    backgroundColor: '#212021',
  },
  touchable: {
    padding: 5,
  },
  text: {
    color: 'white',
  },
});

// export default
export default {
  displayName: 'react-native-color-picker',
  framework: 'React',
  category: 'UI',
  title: 'react-native-color-picker',
  documentationURL: 'react-native-color-picker',
  description: '颜色选择功能的UI组件',
  examples: [
    {
      title: 'react-native-color-picker',
      render: function () {
        return <App />;
      },
    },
  ],
};