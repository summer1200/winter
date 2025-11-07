import {Button, StyleSheet, Text, View} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraFormat,
  useCameraPermission,
} from 'react-native-vision-camera';
import {TestSuite, TestCase, Tester} from '@rnoh/testerino';

export function previewTest() {
  const [cameraPosition, setCameraPosition] = useState<'back' | 'front'>('back');
  const device = useCameraDevice(cameraPosition);
  const [previewCount, setPreviewCount] = useState(0);
  
  const format = useCameraFormat(device, [
    {videoResolution: {width: 3048, height: 2160}},
    {fps: 60},
  ]);
  const {hasPermission, requestPermission} = useCameraPermission();
  const camera = useRef<Camera>(null);
  const [photoFile, setPhotoFile] = useState<string>('');

  if (!device) {
    return <Text>No Devices</Text>;
  }

  if (!hasPermission) {
    requestPermission();
  }

  const onTakePhoto = async () => {
    const result = await camera.current?.takePhoto();
    result && setPhotoFile(JSON.stringify(result));
  };

  const toggleCameraPosition = () => {
    setCameraPosition(current => current === 'back' ? 'front' : 'back');
  };

  const [isActive, setIsActive] = useState(true);
  const [preview, setPreview] = useState(true);

  const changePreview = () => {
    setPreview(v => !v);
  };
  const onPreviewStarted = () => {
    setPreviewCount(count => count + 1);
  }

  return (
    <Tester>
      <TestSuite name="preview">
        <TestCase itShould={`${preview ? '启用预览' : '禁用预览'}`}>
          {preview && (
            <Camera
              style={style.cameraPreview}
              ref={camera}
              device={device}
              isActive={isActive}
              preview={preview}
              photo
              format={format}
              onPreviewStarted={onPreviewStarted}
            />
          )}
          <View style={style.actionBtn}>
            <Button
              title={`changePreview:${preview}`}
              onPress={changePreview}
            />
            <Button
              title={`Switch Camera (${cameraPosition})`}
              onPress={toggleCameraPosition}
            />
            <Text style={style.previewText}>
              预览已启动次数: {previewCount}
            </Text>
          </View>
        </TestCase>
      </TestSuite>
    </Tester>
  );
}

const style = StyleSheet.create({
  cameraPreview: {width: '100%', aspectRatio: 56 / 100},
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
  previewText: {
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
    marginVertical: 10,
  },
});
