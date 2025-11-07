import { Button, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { AutoFocus, CustomWhiteBalance, RNCamera, WhiteBalance } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function whiteBalanceTest() {

  const [whiteBalance, setWhiteBalance] = React.useState<keyof WhiteBalance | CustomWhiteBalance>("auto");

  function setWhiteBalanceFun(value) {
    setWhiteBalance(value);
  }


  const takephoto = () => {
    const options = {
      quality: 0.5
  };
    this.camera.takePictureAsync(options).then((photoResult) => {
      console.log("reactNativeCamera takepicture result:" + photoResult?.path)
  });
  };
  return (
    <Tester>
      <TestSuite name="whiteBalance">
        <TestCase itShould={`whiteBalance:${whiteBalance}`}>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            whiteBalance={whiteBalance}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="sunny" onPress={setWhiteBalanceFun.bind(this,"sunny")}></Button>
            <Button title="cloudy" onPress={setWhiteBalanceFun.bind(this,"cloudy")}></Button>
            <Button title="incandescent" onPress={setWhiteBalanceFun.bind(this,"incandescent")}></Button>
            <Button title="fluorescent" onPress={setWhiteBalanceFun.bind(this,"fluorescent")}></Button>
            <Button title="auto" onPress={setWhiteBalanceFun.bind(this,"auto")}></Button>
            <Button title="takephoto" onPress={takephoto}></Button>
          </View>
        </TestCase>
      </TestSuite>
    </Tester >
  );
}

const style = StyleSheet.create({
  cameraPreview: { width: '100%', aspectRatio: 56 / 100 },
  actionBtn: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    padding: 10,
    gap: 5,
    position: 'absolute',
    top: 300,
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
    color: '#000',
  },
  flipText: {
    color: 'white',
    fontSize: 15,
  },
  flipButton: {
    flex: 0.3,
    height: 40,
    marginHorizontal: 2,
    marginBottom: 10,
    marginTop: 10,
    borderRadius: 8,
    borderColor: 'white',
    borderWidth: 1,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: {
    position: 'absolute',
    bottom: 70,
    zIndex: 2,
    left: 2,
  },
});
