import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestCacheMode() {
  const clearCacheRef = useRef<any>();
   const clearCacheRef1 = useRef<any>();
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
       
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref cacheMode'}
            itShould={'webview api ref  cacheMode' }
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              let [start, setstart] = useState<number>(0)
              let [end, setend] = useState<number>(0)
              let [cacheEnabled, setcacheEnabled] = useState<boolean>(true)
              return (
                <View style={{ padding: 20, height: 700 }}>
                   <View style={{ padding: 20, height: 300 }}>
                    <Text>cacheMode为 LOAD_CACHE_ELSE_NETWORK 时 缓存生效</Text>
                  <WebView
                    source={{ uri: 'https://www.baidu.com/' }}
                    ref={clearCacheRef}
                    cacheMode="LOAD_CACHE_ONLY"
                    cacheEnabled={true}
                    onLoadStart={() => {
                      setstart(new Date().getTime())
                    }}
                    onLoadEnd={(e) => {
                      console.log('总耗时', new Date().getTime() - start);
                      setend(new Date().getTime() - start)
                    }}
                  />
                  <Text>总耗时：{end}</Text>
                  <Button title={'reload'} onPress={() => {
                    setcacheEnabled(cacheEnabled)
                    clearCacheRef?.current.reload();
                  }}></Button>
                </View>
                  <View style={{ padding: 20, height: 300 }}>
                    <Text>cacheMode为 LOAD_NO_CACHE 时 不缓存</Text>
                  <WebView
                    source={{ uri: 'https://www.baidu.com/' }}
                    ref={clearCacheRef1}
                    cacheMode="LOAD_CACHE_ELSE_NETWORK"
                    cacheEnabled={true}
                    onLoadStart={() => {
                      setstart(new Date().getTime())
                    }}
                    onLoadEnd={(e) => {
                      console.log('总耗时', new Date().getTime() - start);
                      setend(new Date().getTime() - start)
                    }}
                  />
                  <Text>总耗时：{end}</Text>
                  <Button title={'reload'} onPress={() => {
                    setcacheEnabled(cacheEnabled)
                    clearCacheRef1?.current.reload();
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
