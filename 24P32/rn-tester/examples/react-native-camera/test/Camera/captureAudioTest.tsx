import { Button, StyleSheet, View, Text } from 'react-native';
import React, { useState } from 'react';
import { AutoFocus, CustomWhiteBalance, RNCamera, WhiteBalance, RecordResponse } from 'react-native-camera';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export function captureAudioTest() {

  const [captureAudio, setCaptureAudio] = React.useState<boolean>(true);
  const [videoResultText, setVideoResultText] = React.useState<string>("");

  function setCaptureAudioFun(value) {
    setCaptureAudio(value);
  }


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


  return (
    <Tester>
      <TestSuite name="captureAudio">
        <TestCase itShould={`captureAudio:${captureAudio}`}>
          <Text>result：{videoResultText}</Text>
          <RNCamera
            ref={ref => {
              this.camera = ref;
            }}
            style={style.cameraPreview}
            captureAudio={captureAudio}
          >
          </RNCamera>
          {/* 按钮组 */}
          <View style={style.actionBtn}>
            <Button title="setCaptureAudio:true" onPress={setCaptureAudioFun.bind(this, true)}></Button>
            <Button title="setCaptureAudio:false" onPress={setCaptureAudioFun.bind(this, false)}></Button>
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
