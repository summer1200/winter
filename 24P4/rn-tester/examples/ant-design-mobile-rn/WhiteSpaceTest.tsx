
import React from 'react';
import { View, Text } from 'react-native';
import { WhiteSpace } from '@ant-design/react-native';
import { TestSuite, TestCase } from '@rnoh/testerino';

export default () => {
  const PlaceHolder = (props: any) => (
    <View
      style={{
        backgroundColor: '#fff',
        width: '100%',
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      {...props}>
      <Text style={{ color: '#bbb' }}>Block</Text>
    </View>
  )
  return (
    <TestSuite name="WhiteSpaceTest">
      <TestCase itShould="render a WhiteSpace size=xs" tags={['C_API']}>
        <WhiteSpace size="xs" style={{ backgroundColor: 'red' }}/>
        <PlaceHolder />
        <WhiteSpace size="xs" style={{ backgroundColor: 'red' }}/>
      </TestCase>
      <TestCase itShould="render a WhiteSpace size=sm" tags={['C_API']}>
        <WhiteSpace size="sm" style={{ backgroundColor: 'red' }}/>
        <PlaceHolder />
        <WhiteSpace size="sm" style={{ backgroundColor: 'red' }}/>        
      </TestCase>
      <TestCase itShould="render a WhiteSpace size=md" tags={['C_API']}>
        <WhiteSpace style={{ backgroundColor: 'red' }}/>
        <PlaceHolder />
        <WhiteSpace style={{ backgroundColor: 'red' }}/>
      </TestCase>
      <TestCase itShould="render a WhiteSpace size=lg" tags={['C_API']}>
        <WhiteSpace size="lg" style={{ backgroundColor: 'red' }}/>
        <PlaceHolder />
        <WhiteSpace size="lg" style={{ backgroundColor: 'red' }}/>        
      </TestCase>
      <TestCase itShould="render a WhiteSpace size=xl" tags={['C_API']}>
        <WhiteSpace size="xl" style={{ backgroundColor: 'red' }}/>
        <PlaceHolder />
        <WhiteSpace size="xl" style={{ backgroundColor: 'red' }}/>        
      </TestCase>
    </TestSuite>
  );
};