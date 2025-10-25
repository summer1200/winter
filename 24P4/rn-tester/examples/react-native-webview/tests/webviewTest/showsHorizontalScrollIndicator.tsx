import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestShowsHorizontalScrollIndicator() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref showsHorizontalScrollIndicator'}
            itShould={`webview api ref showsHorizontalScrollIndicator`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ padding: 20, height: 700 }}>
                    <View style={{ padding: 20, height: 300 }}>
                    <Text>showsHorizontalScrollIndicator 为 false 时  双指放大网页下方不会出现水平滚动条 </Text>
                  <WebView
                    source={{ uri: 'https://www.example.com' }}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
                  <View style={{ padding: 20, height: 300 }}>
                    <Text>showsHorizontalScrollIndicator 为 true 时 双指放大网页下方会出现水平滚动条 </Text>
                  <WebView
                    source={{ uri: 'https://www.example.com' }}
                    showsHorizontalScrollIndicator={true}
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