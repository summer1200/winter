import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestinjectedJavaScriptBeforeContentLoaded() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api injectedJavaScriptBeforeContentLoaded'}
            itShould={`webview api injectedJavaScriptBeforeContentLoaded`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ padding: 20, height: 500 }}>
                  <Text> injectedJavaScriptBeforeContentLoaded</Text>
                  <WebView
                    source={{ uri: 'www.baidu.com' }}
                    mediaPlaybackRequiresUserAction={true}
                      injectedJavaScriptBeforeContentLoaded={`alert('this alert for webview api injectJavaScript test')`}
                     onMessage={({ nativeEvent }) => {
                        setState(true);
                     }}
                        
                     />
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
