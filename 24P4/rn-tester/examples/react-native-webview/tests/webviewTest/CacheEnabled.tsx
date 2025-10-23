import WebView from 'react-native-webview';
import { ScrollView, StatusBar, View, Button, Text, TextInput } from 'react-native';
import { TestCase, Tester,TestSuite } from '@rnoh/testerino';
import React, { useRef, useState } from 'react';

export default function WebViewTestClearCacheRef() {
  const clearCacheRef = useRef<any>();
   const clearCacheRef1 = useRef<any>();


  const clearCache = () => {
    clearCacheRef?.current.clearCache(true);
  };
  const clearCache1 = () => {
    clearCacheRef1?.current.clearCache(false);
  };
  return (
    <View style={{ flex:1}}>
        <Tester style={{ paddingBottom: 80 }}>
       
        <TestSuite name="react-native-webview">
            <TestCase
            key={'webview api ref clearCache cacheEnabled'}
            itShould={`webview api ref clearCache value LOAD_CACHE_ELSE_NETWORK  cacheEnabled value true`}
            tags={['C_API']}
            initialState={false}
            arrange={({ setState }) => {
              let [start, setstart] = useState<number>(0)
              let [end, setend] = useState<number>(0)
              let [cacheEnabled, setcacheEnabled] = useState<boolean>(true)
              return (
                <View style={{ padding: 20, height: 700 }}>
                   <View style={{ padding: 20, height: 300 }}>
                    <Text>clearCache为 true 时 清除缓存  耗时较长</Text>
                  <WebView
                    source={{ uri: 'https://developer.huawei.com/' }}
                    ref={clearCacheRef}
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
                  <Button title={'clearCache'} onPress={clearCache}></Button>
                  <Button title={'reload'} onPress={() => {
                    setcacheEnabled(cacheEnabled)
                    clearCacheRef?.current.reload();
                  }}></Button>
                </View>
                  <View style={{ padding: 20, height: 300 }}>
                    <Text>clearCache为 false 时 不清除缓存直接刷新  耗时较短</Text>
                  <WebView
                    source={{ uri: 'https://developer.huawei.com/' }}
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
                  <Button title={'clearCache'} onPress={clearCache1}></Button>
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