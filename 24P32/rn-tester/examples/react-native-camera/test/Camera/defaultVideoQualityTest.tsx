import { Button, StyleSheet, View, Text } from 'react-native';
import React, { useState } from 'react';
import { AutoFocus, CustomWhiteBalance, RNCamera, WhiteBalance, RecordResponse, VideoQuality } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function defaultVideoQualityTest() {

  const [defaultVideoQuality, setDefaultVideoQuality] = React.useState<keyof VideoQuality>("1080p");

  const startRecording = () => {
    const recordOptions = {
      mute: false,
      maxDuration: 5,
    }
    this.camera.recordAsync(recordOptions).then((videoResult: RecordResponse) => {
      console.log("recordAsync result:" + videoResult.uri)
      setVideoResultText(JSON.stringify(videoResult))
    });
    setVideoResultText(JSON.stringify("record start"))
  };

  const stopRecording = () => {
    this.camera.stopRecording();
  };


  function setDefaultVideoQualityFun(value) {
    setDefaultVideoQuality(value);
  }

  const [videoResultText, setVideoResultText] = React.useState<string>("");

  return (
    <Tester>
      <TestSuite name="defaultVideoQuality">
        <TestCase itShould={`defaultVideoQuality`}>
          <Text>result：{videoResultText}</Text>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            defaultVideoQuality={defaultVideoQuality}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="2160p" onPress={setDefaultVideoQualityFun.bind(this, "2160p")}></Button>
            <Button title="1080p" onPress={setDefaultVideoQualityFun.bind(this, "1080p")}></Button>
            <Button title="720p" onPress={setDefaultVideoQualityFun.bind(this, "720p")}></Button>
            <Button title="startRecording" onPress={startRecording}></Button>
            <Button title="stopRecording" onPress={stopRecording}></Button>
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
