import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester, TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestSource() {
  const htmlSource = `
  <head>
      <meta name="viewport"
          content="width=device-width,initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no">
      
  </head>
  
  <body>
      <div>这是一个静态的html</div>
  </body>
  
  </html>
  `
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
          <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api uri'}
            itShould={`webview api uri`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ height:400,width:'100%'}}>
                  <WebView source={{ uri: 'www.baidu.com' }} />
                </View>
              );
            }}
            assert={async ({ expect, state }) => {
              expect(state).to.be.true;
            }}
            />
            <TestCase
            key={'webview api html'}
            itShould={`webview api html`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ height:150,width:'100%'}}>
                  <WebView source={{ html: htmlSource }} />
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