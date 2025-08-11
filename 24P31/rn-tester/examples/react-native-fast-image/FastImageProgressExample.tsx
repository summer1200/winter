import React, { useRef, useEffect, useState } from 'react';
import { StyleSheet, View, Text,Button } from 'react-native';
import FastImage from 'react-native-fast-image';
import { TestSuite, Tester, TestCase } from '@rnoh/testerino';


export const FastImageProgressExample = () => {
  const [imageUrl, setImageUrl] = useState('https://res.vmallres.com//uomcdn/CN/pms/202405/9F47CCC9E8C2DB0FE903BFC4135ADB8B.jpg')
  const [state, setState] = useState<{
    mount: number;
    start?: number;
    progress?: number;
    end?: number;
    layout?: object;
  }>({
    mount: Date.now(),
    start: undefined,
    progress: undefined,
    end: undefined,
    layout: undefined
  });
  useEffect(() => {
     setImageUrl(`${imageUrl}?t=${Date.now()}`)
  }, [])

  const { mount, progress, end, start, layout } = state;
  return (
    <TestSuite name='progress'>
      <FastImage
        style={styles.image}
        source={{ uri: imageUrl, }}
        onLoadStart={() => setState(s => ({ ...s, start: Date.now() }))}
        onProgress={e => {
          const p = Math.round(
            100 * (e.nativeEvent.loaded / e.nativeEvent.total),
          ) || 0;
          setState(s => ({
            ...s,
            progress: p,
          }));
        }}
        onLoad={() => setState(s => ({ ...s, end: Date.now() }))}
        onLoadEnd={() => { }}
        onLayout={(e) => { setState(s => ({ ...s, layout: e })); }}
      />
      <View>
        <Button
          onPress={()=>{setImageUrl('https://res.vmallres.com//uomcdn/CN/pms/202405/9F47CCC9E8C2DB0FE903BFC4135ADB8B.jpg?timestamp='+new Date().getTime())}}
          title='reload' />
      </View>
      <TestCase itShould='onLoad'>
        <Text>
          onLoad
          {end !== undefined && ` - ${end - mount} ms`}
        </Text>
      </TestCase>
      <TestCase itShould='onProgress'>
        <Text>
          onProgress
          {progress !== undefined && ` - ${progress} %`}
        </Text>
      </TestCase>
      <TestCase itShould='onLoadStart'>
        <Text>
          onstart
          {start !== undefined && ` - pass `}
        </Text>
      </TestCase>
      <TestCase itShould='onLayout'>
        <Text>
          onLayout:
          {layout !== undefined && ` - pass `}
        </Text>
      </TestCase>
    </TestSuite>
  );
};

const styles = StyleSheet.create({
  section: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  image: {
    height: 100,
    backgroundColor: '#ddd',
    width: 100,
    flex: 0,
  },
});
