import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestGeolocationEnabled() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref geolocationEnabled'}
            itShould={`webview api ref geolocationEnabled`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ padding: 20, height: 700 }}>
                    <View style={{ padding: 20, height: 300 }}>
                    <Text>geolocationEnabled为 true 时 开启定位 </Text>
                  <WebView
                    source={{ uri: 'm.amap.com' }}
                    geolocationEnabled={true}
                  />
                </View>
                  <View style={{ padding: 20, height: 300 }}>
                    <Text>geolocationEnabled为 false 时 关闭定位 </Text>
                  <WebView
                    source={{ uri: 'm.amap.com' }}
                    geolocationEnabled={false}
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