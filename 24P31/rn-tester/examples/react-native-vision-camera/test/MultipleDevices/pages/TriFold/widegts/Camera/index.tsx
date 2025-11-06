/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {useContext, useEffect, useRef, useState} from 'react';
import {Dimensions, StyleSheet, ViewStyle} from 'react-native';
import {
  Camera as VisionCamera,
  useCameraDevice,
  useCameraFormat,
  useCameraPermission,
} from 'react-native-vision-camera';
import Context from '../../Context';
import {emitter} from '../../EventEmitter';
import type {ActionType} from '../../EventEmitter/types';
import {useIsForeground} from '../../hooks/useIsForeground';
import {useIsFocused} from '@react-navigation/core';
import {useBreakpointValue, useHeightBreakpointValue} from '@hadss/react_native_adaptive_layout';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
/**
 * @description 相机组件
 * @returns
 */
const Camera = props => {
  const {isOpenVideo = false, isOpenPhoto = true} = props;
  const {width, height} = Dimensions.get('window');
  const [pending, setPending] = useState<boolean>(false);
  const [photoAspectRatio, setPhotoAspectRatio] = useState<number>(4 / 3);
  const [videoAspectRatio, setVideoAspectRatio] = useState<number>(16 / 9);
  const camera = useRef<VisionCamera>(null);
  const {zoom, setZoom, position, setPath, setIsRecording, setPosition, setMediaType, mode} = useContext(Context);
  const {hasPermission, requestPermission} = useCameraPermission();
  const isSmall = useBreakpointValue<boolean>({
    base: true,
    sm: true,
    md: false,
    lg: false,
  });
  const isMedium = useHeightBreakpointValue<boolean>({
    base: false,
    sm: false,
    md: true,
    lg: false,
  });

  let device = useCameraDevice(position);

  const format = useCameraFormat(device, [
    {fps: 60},
    {videoAspectRatio: isSmall && isMedium ? 1 : 16 / 9},
    {videoResolution: 'max'},
    {photoAspectRatio: isSmall && isMedium ? 1 : 4 / 3},
    {photoResolution: 'max'},
  ]);

  const handleAction = async (data?: ActionType) => {
    if (data === 'take_photo') {
      const photoFile = await camera?.current?.takePhoto();
      setPath({uri: `file://${photoFile?.path}`});
      setMediaType('photo');
      CameraRoll.saveAsset(photoFile?.path);
    }
    if (data === 'start_record') {
      setIsRecording(true);
      await camera?.current?.startRecording({
        flash: 'off',
        videoBitRate: 'extra-low',
        videoCodec: 'h265',
        onRecordingFinished: video => {
          setPath({uri: `file://${video.path}`});
          setMediaType('video');
          CameraRoll.saveAsset(video.path);
          console.log(video);
        },
        onRecordingError(error) {
          console.log(error);
        },
      });
    }
    if (data === 'stop_record') {
      setIsRecording(false);
      await camera?.current?.stopRecording();
    }
    if (data === 'switch') {
      setPosition(pre => (pre === 'back' ? 'front' : 'back'));
    }
  };
  const handleOrientationChange = ({window}) => {
    const newWidth = window.width;
    const newHeight = window.height;
    setVideoAspectRatio(newWidth > newHeight ? 16 / 9 : 9 / 16);
    setPhotoAspectRatio(newWidth > newHeight ? 4 / 3 : 3 / 4);
  };

  // 添加监听
  const subscription = Dimensions.addEventListener('change', handleOrientationChange);
  useEffect(() => {
    emitter.subscribe<ActionType>('camera:action', handleAction);
    return () => {
      emitter.unsubscribe('camera:action', handleAction);
      subscription?.remove();
    };
  }, []);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission().then(() => {
        handleChange();
      });
    }
  }, [width, height]);

  const setStatus = (): Promise<any> => {
    setPending(true);
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({});
      }, 300);
    });
  };

  const handleChange = () => {
    setStatus().then(() => {
      if (device == null) {
        setPosition(pre => (pre === 'back' ? 'front' : 'back'));
        setStatus().then(() => {
          setPending(false);
        });
      } else {
        setPending(false);
      }
    });
  };

  useEffect(() => {
    handleChange();
  }, []);

  return (
    <VisionCamera
      ref={camera}
      device={device!}
      isActive
      isMirrored={isSmall && isMedium}
      video={isOpenVideo}
      photo={isOpenPhoto}
      preview
      videoAspectRatio={videoAspectRatio}
      photoAspectRatio={photoAspectRatio}
      audio={true}
      zoom={zoom}
      resizeMode='cover'
      videoHdr={false}
      style={{
        height: '100%',
        width: '100%',
      }}
    />
  );
};

export default Camera;
