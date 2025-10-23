import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestRequestFocusRef() {
  const requestFocusRef = useRef<any>();
  const requestFocus = () => {
    requestFocusRef?.current.requestFocus();
  };
   const requestFocusRef1 = useRef<any>();
  const requestFocus1 = () => {
  
  };

  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref requestFocus'}
            itShould={`webview api ref requestFocus`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
              <ScrollView style={{ padding: 20, height: 700 }}>
                <View style={{ padding: 20, height: 650 }}>
                   <View style={{ padding: 20, height: 300 }}>
                    <Text>点击requestFocus 聚焦到输入框</Text>
                  <WebView
                    source={{ uri: 'www.baidu.com' }}
                    ref={requestFocusRef}
                  />
                  <Button
                    title={'requestFocus'}
                    onPress={requestFocus}></Button>
                  <TextInput style={{ backgroundColor: 'green' }} placeholder='点我聚焦，输入框聚焦' />
                  </View>
                    <View style={{ padding: 20, height: 300 }}>
                    <Text>点击requestFocus 不会聚焦到输入框</Text>
                  <WebView
                    source={{ uri: 'www.baidu.com' }}
                    ref={requestFocusRef1}
                  />
                  <Button
                    title={'requestFocus1'}
                    onPress={requestFocus1}></Button>
                  <TextInput style={{ backgroundColor: 'green' }} placeholder='点我聚焦，输入框聚焦' />
                  </View>
                </View>
              </ScrollView>
              );
            }}
            assert={async ({ expect, state }) => {
              expect(state).to.be.true;
            }}
          />
          </TestSuite>
        </Tester>
    </View>
  );
}