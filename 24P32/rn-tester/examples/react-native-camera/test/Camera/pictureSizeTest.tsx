import { Button, StyleSheet, View, Text } from 'react-native';
import React, { useState } from 'react';
import { RNCamera } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function pictureSizeTest() {

  // 属性
  const [photoResultText, setphotoResultText] = React.useState<string>("");

  const [pictureSize, setPictureSize] = useState("1920x1080");

  function setPictureSizeFun(value) {
    console.log("picturesize rn:" + value)
    setPictureSize(value);
  }
  const takephoto = () => {
    const options = {
      quality: 0.5
    };
    this.camera.takePictureAsync(options).then((photoResult) => {
      console.log("reactNativeCamera takepicture result:" + photoResult?.path)
      setphotoResultText(JSON.stringify(photoResult))
    });
  };
  return (
    <Tester>
      <TestSuite name="pictureSize">
        <TestCase itShould={`pictureSize:${pictureSize}`}>
          <Text>result：{photoResultText}</Text>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            pictureSize={pictureSize}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="1920x1080" onPress={setPictureSizeFun.bind(this, "1920x1080")}></Button>
            <Button title="640x480" onPress={setPictureSizeFun.bind(this, "640x480")}></Button>
            <Button title="720x720" onPress={setPictureSizeFun.bind(this, "720x720")}></Button>
            <Button title="960x720" onPress={setPictureSizeFun.bind(this, "960x720")}></Button>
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
