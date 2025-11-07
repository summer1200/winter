import { Button, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { RNCamera } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function ZoomTest() {

  // 属性

  const [zoom, setZoom] = useState(0.1);

  const getRandomNumber = (min: number, max: number): number => {
    return Math.random();
  };

  const changeZoom = () => {
    setZoom(getRandomNumber(0,  1));
  };
  const changeZoom0_2X = () => {
    setZoom(0.2);
  };
  const changeZoom0_4X = () => {
    setZoom(0.4);
  };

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
      <TestSuite name="zoom">
        <TestCase itShould={`zoom:${zoom}`}>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            zoom={zoom}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="zoomRange" onPress={changeZoom}></Button>
            <Button title="zoom0.2x" onPress={changeZoom0_2X}></Button>
            <Button title="zoom0.4x" onPress={changeZoom0_4X}></Button>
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
