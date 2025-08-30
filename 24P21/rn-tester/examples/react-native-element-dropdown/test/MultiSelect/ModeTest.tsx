import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

const imageSource = require('../assets/react-native-logo.png');
const data = [
  { label: 'Item 1', value: '1', image: imageSource },
  { label: 'Item 2', value: '2', image: imageSource },
  { label: 'Item 3', value: '3', image: imageSource },
  { label: 'Item 4', value: '4', image: imageSource },
  { label: 'Item 5', value: '5', image: imageSource },
];

const Demo = (props: any) => {
  const [value, setValue] = useState<string[]>([]);

  return (
    <>
      <MultiSelect
        style={styles.MultiSelect}
        mode="default"
        labelField="label"
        valueField="value"
        data={data}
        search
        maxHeight={300}
        placeholder="请选择....."
        value={value}
        onChange={(item: any) => {
          setValue(item);
        }}
        activeColor="#FF8A2D2D"
        {...props}
      />
    </>
  );
};

export const ModeTest = () => {
  return (
    <Tester>
      <TestSuite name="mode">
        <TestCase itShould="default">
          <View style={styles.testCaseContainer}>
            <Demo mode="default" />
          </View>
        </TestCase>
      </TestSuite>
      <TestSuite name="mode">
        <TestCase itShould="modal">
          <View style={styles.testCaseContainer}>
            <Demo mode="modal" />
          </View>
        </TestCase>
      </TestSuite>
      <TestSuite name="mode">
        <TestCase itShould="auto1">
          <View style={styles.testCaseContainer}>
            <Demo mode="auto" />
          </View>
        </TestCase>
      </TestSuite>
      <TestSuite name="mode">
        <TestCase itShould="auto2">
          <View style={styles.testCaseContainer}>
            <Demo mode="auto" />
          </View>
        </TestCase>
      </TestSuite>
    </Tester>
  );
};

const styles = StyleSheet.create({
  MultiSelect: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  testCaseContainer: {
    paddingVertical: 30,
  },
});
