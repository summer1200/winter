import { Button, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { RNCamera } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function ExposureTest() {

  const [exposure, setExposure] = useState(0);

  function setExposureFun(value) {
    setExposure(value);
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
      <TestSuite name="exposure">
        <TestCase itShould={`exposure:${exposure}`}>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            exposure={exposure}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="exposure:-1" onPress={setExposureFun.bind(this, -1)}></Button>
            <Button title="exposure:1" onPress={setExposureFun.bind(this, 1)}></Button>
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
