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

import {useContext, useCallback} from 'react';
import type {ReactNode} from 'react';
import {View, Image, StyleSheet, TouchableOpacity} from 'react-native';
import type {ViewStyle} from 'react-native';
import {
  useBreakpointValue,
  useHeightBreakpointValue,
} from '@hadss/react_native_adaptive_layout';
import Context from '../../Context';
import {emitter} from '../../EventEmitter';
import type {ActionType} from '../../EventEmitter/types';

const PHOTO_ACTION = require('../../../../../assets/pic/take_photo.png');
const VIDEO_START = require('../../../../../assets/pic/start_record.png');
const VIDEO_STOP = require('../../../../../assets/pic/stop_record.png');
const ZOOM = require('../../../../../assets/pic/zoom_1.png');
const SWITCH = require('../../../../../assets/pic/switch_camera.png');

/**
 * @description 相机操作按钮三金刚
 * @returns ReactNode
 */
const Action = () => {
  const {mode, isRecording, path, setIsRecording, mediaType} = useContext(Context);
  const currentBp = useBreakpointValue<string>({
    base: 'base',
    md: 'md',
    lg: 'lg',
  }) as string;
  const isSmall = useHeightBreakpointValue<boolean>({
    base: false,
    sm: true,
    md: true,
    lg: false,
  });
  console.log('isSmall==============', isSmall);
  /**
   * @description 相机底部action操作按钮，根据不同屏幕类型断点自行设置样式，合理使用布局方式！
   */
  const containerStyle = useBreakpointValue<ViewStyle>({
    base: {
      columnGap: 46,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    md: {
      rowGap: 46,
      flexDirection: isSmall ? 'column' : 'column-reverse',
      alignItems: 'center',
      justifyContent: 'flex-start',
      height: 200,
    },
    lg: {
      flexDirection: 'column-reverse',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 60,
      rowGap: 46,
      height: 300,
    },
  });
  const onPress = (data?: ActionType) => {
    if (data) {
      emitter.publish<ActionType>('camera:action', data);
    } else {
      let command: ActionType;
      if (mode === 'photo') {
        command = 'take_photo';
      } else {
        if (isRecording) {
          command = 'stop_record';
          setIsRecording(false);
        } else {
          command = 'start_record';
          setIsRecording(true);
        }
      }
      emitter.publish<ActionType>('camera:action', command);
    }
  };
  const renderIcon = useBreakpointValue<ReactNode>({
    base: (
      <TouchableOpacity
        onPress={() => {
          onPress('switch');
        }}>
        <Image source={SWITCH} style={styles.switch} />
      </TouchableOpacity>
    ),
    sm: (
      <TouchableOpacity
        onPress={() => {
          !isSmall ? onPress('switch') : null;
        }}>
        <Image source={isSmall ? ZOOM : SWITCH} style={styles.switch} />
      </TouchableOpacity>
    ),
    md: (
      <TouchableOpacity
        onPress={() => {
          onPress('switch');
        }}>
        <Image source={SWITCH} style={styles.switch} />
      </TouchableOpacity>
    ),
    lg: (
      <TouchableOpacity
        onPress={() => {
          onPress('switch');
        }}>
        <Image source={SWITCH} style={styles.switch} />
      </TouchableOpacity>
    ),
  });


  const CenterAction = () => {
    return (
      <TouchableOpacity onPress={() => onPress()}>
        {mode === 'photo' ? (
          <Image source={PHOTO_ACTION} style={styles.capture} />
        ) : isRecording ? (
          <Image source={VIDEO_STOP} style={styles.capture} />
        ) : (
          <Image source={VIDEO_START} style={styles.capture} />
        )}
      </TouchableOpacity>
    );
  };
  return currentBp === 'md' && isSmall ? (
    <View style={containerStyle}>
      <CenterAction />
    </View>
  ) : (
    <View style={containerStyle}>
      <CenterAction />
      {!isRecording && renderIcon}
    </View>
  );
};

const styles = StyleSheet.create({
  capture: {
    width: 76,
    height: 76,
  },
  switch: {
    width: 44,
    height: 44,
    overflow: 'hidden',
  },
});

export default Action;
