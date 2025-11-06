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

import React, {useState} from 'react';
import {StyleSheet, View, Dimensions, Image} from 'react-native';
import {useBreakpointValue, useHeightBreakpointValue} from '@hadss/react_native_adaptive_layout';
import type {ViewStyle, ImageSourcePropType} from 'react-native';
import Context from './Context';
import type {ModeType, CameraPosition} from './Context';
import {Options, ModeSetting, Action, Camera, Counter} from './widegts';

// const ZOOM = require('../../../assets/pic/zoom_range.png');

/**
 * @description 拍照录像页
 * @param navigation
 * @returns ReactNode
 */
const Pic = ({navigation}: any) => {
  const [mode, setMode] = useState<ModeType>('photo');
  const [mediaType, setMediaType] = useState<ModeType>('photo');
  const [position, setPosition] = useState<CameraPosition>('back');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [path, setPath] = useState<ImageSourcePropType>(
    require('../../../assets/pic/ic_camera_shoot_bar_photo_normal.png'),
  );
  const [isOpenVideo, setIsOpenVideo] = useState(false);
  const [isOpenPhoto, setIsOpenPhoto] = useState(true);
  const [isLandscape, setIsLandscape] = useState(false);
  const {width, height} = Dimensions.get('window');
  const handleDimensionsChange = ({window}) => {
    setIsLandscape(window.width > window.height);
  };
  const [zoom, setZoom] = useState(1);
  const subscription = Dimensions.addEventListener('change', handleDimensionsChange);

  /** 高度是否匹配小折叠或者小分屏 */
  const isSmall = useHeightBreakpointValue<boolean>({
    base: false,
    // 小分屏
    sm: true,
    // 小折叠
    md: true,
    lg: false,
  });
  const isMd = useBreakpointValue<boolean>({
    base: false,
    sm: false,
    md: true,
    lg: false,
  });

  /** 容器动态内间距 */
  const padding = useBreakpointValue<ViewStyle>({
    base: {paddingTop: 36, paddingBottom: 28},
    sm: isSmall ? {paddingTop: 16, paddingBottom: 0} : {paddingTop: 36, paddingBottom: 0},
    md: {paddingTop: 0, paddingBottom: 28},
  });

  const cameraContainer = useBreakpointValue<ViewStyle>({
    base: {
      position: 'absolute',
      width: isOpenVideo ? height * (9 / 16) : height * (3 / 4),
      height: height,
      zIndex: 0,
      top: isOpenVideo ? 0 : -78,
    },
    md: {
      flex: 1,
      position: 'absolute',
      left: !isLandscape && mode === 'photo' && isMd && isSmall ? -60 : 0,
      width: '100%',
      height: '100%',
    },
  });
  return (
    <Context.Provider
      value={{
        mode,
        setMode,
        position,
        setPosition,
        isRecording,
        setIsRecording,
        path,
        setPath,
        mediaType,
        setMediaType,
        isOpenVideo,
        setIsOpenVideo,
        isOpenPhoto,
        setIsOpenPhoto,
        zoom,
        setZoom,
      }}>
      <View style={[styles.container, {...padding}]}>
        <Options
          onPress={() => {
            navigation.goBack();
          }}
        />
        {isRecording && <Counter />}
        <View style={cameraContainer}>
          <Camera isOpenVideo={isOpenVideo} isOpenPhoto={isOpenPhoto} zoom={zoom} />
        </View>
        <Wrapper width={width} isSmall={isSmall ?? false} />
        {/* <Preview /> */}
      </View>
    </Context.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center', // 垂直居中
    alignItems: 'center', // 水平居中
  },
});

/**
 * @description 相机底部区域或右侧区域，需要根据屏幕端点进行设置
 * @param props
 * @returns
 */
const Wrapper = (props: {width: number; isSmall: boolean}) => {
  // const zoom = useBreakpointValue<ViewStyle>({
  //   base: {
  //     paddingLeft: (props.width - 110) / 2 + 19.5,
  //     display: props.isSmall ? 'none' : 'flex',
  //   },
  // });
  const render = useBreakpointValue({
    base: (
      <View
        style={{
          bottom: props.isSmall ? 8 : 112,
          width: '100%',
          position: 'absolute',
        }}>
        {/* <View style={zoom}>
          <Image source={ZOOM} style={{width: 105, height: 32}} />
        </View> */}
        <ModeSetting />
        <Action />
      </View>
    ),
    md: (
      <View
        style={{
          width: 90,
          position: 'absolute',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'space-around',
          right: 10,
        }}>
        <ModeSetting />
        <Action />
      </View>
    ),
  });
  return <>{render}</>;
};

export default Pic;
