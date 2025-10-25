import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestMediaPlaybackRequiresUserAction() {
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api mediaPlaybackRequiresUserAction'}
            itShould={`webview api mediaPlaybackRequiresUserAction`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              return (
                <View style={{ padding: 20, height: 500 }}>
                  <Text> mediaPlaybackRequiresUserAction=true</Text>
                  <WebView
                    source={{ uri: 'https://res.vmallres.com//uomcdn/CN/cms/202210/C75C7E20060F3E909F2998E13C3ABC03.mp4' }}
                    mediaPlaybackRequiresUserAction={true} />
                  <Text> mediaPlaybackRequiresUserAction=false</Text>
                  <WebView
                    source={{ uri: 'https://res.vmallres.com//uomcdn/CN/cms/202210/C75C7E20060F3E909F2998E13C3ABC03.mp4' }}
                    mediaPlaybackRequiresUserAction={false} />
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