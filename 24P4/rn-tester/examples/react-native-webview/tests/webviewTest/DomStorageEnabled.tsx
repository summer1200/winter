import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestDomStorageEnabled() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
          <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api domStorageEnabled'}
            itShould={`webview api domStorageEnabled`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              const webView1 = useRef<any>();
               const webView2 = useRef<any>();
              return (
                <View style={{height:700 }}>
                      <View style={{height:300 }}>
                        <Text>domStorageEnabled 为true 点击按钮弹出弹窗</Text>
                  <WebView
                    source={{ uri: 'www.baidu.com' }}
                    ref={webView1}
                    domStorageEnabled={true}
                  />
                  <Button title='弹窗' onPress={() => {
                    webView1?.current.injectJavaScript("localStorage.setItem('name', 'John');alert('name:=='+localStorage.getItem('name'));");
                  }}></Button>
                  </View>
                    <View style={{height:300 }}>
                        <Text>domStorageEnabled 为false 点击按钮禁止弹窗</Text>
                  <WebView
                    source={{ uri: 'www.baidu.com' }}
                    ref={webView2}
                    domStorageEnabled={false}
                  />
                  <Button title='弹窗' onPress={() => {
                    webView2?.current.injectJavaScript("localStorage.setItem('name', 'John');alert('name:=='+localStorage.getItem('name'));");
                  }}></Button>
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