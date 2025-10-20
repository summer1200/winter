import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestScalesPageToFit() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
          <TestSuite name="react-native-webview">
            <TestCase
              key={'webview api scalesPageToFit'}
              itShould={`webview api scalesPageToFit`}
              tags={['C_API']}
              initialState={false}
              arrange={({ setState }) => {
          
                return (
                     <View style={{ padding: 20, height: 700 }}>
                      <View style={{ padding: 20, height: 300 }}>
                        <Text>scalesPageToFit 为true 页面可以双指缩放</Text>
                    <WebView
                      source={{ uri: 'https://developer.huawei.com/consumer/cn/devservice/use' }}
                      scalesPageToFit={true}
                      style={{ flex: 1 }}
                    />
                    </View>
                      <View style={{ padding: 20, height: 300 }}>
                        <Text>scalesPageToFit 为false 页面缩放无效</Text>
                    <WebView
                      source={{ uri: 'https://developer.huawei.com/consumer/cn/devservice/use' }}
                      scalesPageToFit={false}
                      style={{ flex: 1 }}
                    />
                    </View>
                  </View>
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