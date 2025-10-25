import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestShowsVerticalScrollIndicator() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref showsVerticalScrollIndicator'}
            itShould={`webview api ref showsVerticalScrollIndicator`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ padding: 20, height: 700 }}>
                    <View style={{ padding: 20, height: 300 }}>
                    <Text>showsVerticalScrollIndicator 为 false 时  双指放大网页左侧不会出现垂直滚动条 </Text>
                  <WebView
                    source={{ uri: 'https://www.example.com' }}
                    showsVerticalScrollIndicator={false}
                  />
                </View>
                  <View style={{ padding: 20, height: 300 }}>
                    <Text>showsVerticalScrollIndicator 为 true 时  双指放大网页左侧会出现垂直滚动条 </Text>
                  <WebView
                    source={{ uri: 'https://www.example.com' }}
                    showsVerticalScrollIndicator={true}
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