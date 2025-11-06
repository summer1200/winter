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

import type {FC} from 'react';
import {Image, TouchableOpacity} from 'react-native';
import type {ImageSourcePropType} from 'react-native';

/** icon组件入参 */
export type IconProps = {
  /** icon source */
  source: ImageSourcePropType;
  /** icon 宽度 */
  width: number;
  /** icon 高度 */
  height: number;
  /** onpress 事件方法 */
  onPress?: () => void;
};

/**
 * @description Icon组件
 * @param IconProps
 * @returns
 */
const Icon: FC<IconProps> = ({source, width, height, onPress = () => {}}) => (
  <TouchableOpacity onPress={onPress}>
    <Image style={{width, height}} source={source} />
  </TouchableOpacity>
);

export default Icon;
