import { Button, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { RNCamera } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function maxZoomTest() {

  // 属性

  const [zoom, setZoom] = useState(0.1);
  const [maxZoom, setMaxZoom] = useState(1);

  const changeZoom0_2X = () => {
    setZoom(0.2);
  };
  const changeZoom0_4X = () => {
    setZoom(0.4);
  };

  const changeZoom0_8X = () => {
    setZoom(0.8);
  };

  const changemaxZoom0_5X = () => {
    setMaxZoom(0.5);
  };

  const changeMaxZoom0_1X = () => {
    setMaxZoom(0.1);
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
      <TestSuite name="maxZoom">
        <TestCase itShould={`maxZoom:${maxZoom}`}>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            zoom={zoom}
            maxZoom={maxZoom}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="zoom0.1x" onPress={changeZoom0_2X}></Button>
            <Button title="zoom0.4x" onPress={changeZoom0_4X}></Button>
            <Button title="zoom0.8" onPress={changeZoom0_8X}></Button>
            <Button title="maxZoom0.5x" onPress={changemaxZoom0_5X}></Button>
            <Button title="maxZoom0.1x" onPress={changeMaxZoom0_1X}></Button>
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
